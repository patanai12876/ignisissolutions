import { Resend } from 'resend'
import { createHash } from 'node:crypto'

const contactServices = new Set([
  'Digital Marketing',
  'Web Development',
  'Branding',
  'Social Media Management',
  'SaaS Development',
  'Digital Business Growth',
  'Other',
])

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const MAX_REQUEST_BYTES = 12_000
const rateLimitByIp = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_SCRIPT = `
  local count = redis.call('INCR', KEYS[1])
  if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end
  return { count, redis.call('PTTL', KEYS[1]) }
`

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })
}

function textValue(value: unknown): value is string {
  return typeof value === 'string'
}

function getRateLimitKey(request: Request) {
  // x-real-ip is set by the hosting proxy. Avoid trusting a client supplied
  // x-forwarded-for value, which can be spoofed to bypass the limiter.
  const address = request.headers.get('x-real-ip')?.trim() || 'unknown'
  return createHash('sha256').update(address).digest('hex')
}

function consumeLocalRateLimit(key: string) {
  const now = Date.now()

  if (rateLimitByIp.size > 1000) {
    for (const [ip, entry] of rateLimitByIp) {
      if (entry.resetAt <= now) rateLimitByIp.delete(ip)
    }
  }

  // Bound memory use if a long-lived instance receives many unique client IPs.
  if (rateLimitByIp.size >= 5000 && !rateLimitByIp.has(key)) {
    const oldestKey = rateLimitByIp.keys().next().value
    if (oldestKey) rateLimitByIp.delete(oldestKey)
  }

  const current = rateLimitByIp.get(key)

  if (!current || current.resetAt <= now) {
    rateLimitByIp.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return { limited: false, retryAfter: 0 }
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    }
  }

  current.count += 1

  return { limited: false, retryAfter: 0 }
}

async function consumeRateLimit(key: string) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '')
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN

  if (redisUrl && redisToken) {
    try {
      const response = await fetch(redisUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          'EVAL',
          RATE_LIMIT_SCRIPT,
          '1',
          `contact:rate-limit:${key}`,
          String(RATE_LIMIT_WINDOW_MS),
        ]),
        cache: 'no-store',
      })

      if (!response.ok) throw new Error(`Rate limiter returned ${response.status}`)
      const payload: { result?: [number, number]; error?: string } = await response.json()
      if (payload.error || !Array.isArray(payload.result) || payload.result.length < 2) {
        throw new Error('Rate limiter returned an invalid response')
      }

      const [count, ttl] = payload.result.map(Number)
      if (!Number.isFinite(count) || !Number.isFinite(ttl)) {
        throw new Error('Rate limiter returned invalid counters')
      }

      return {
        limited: count > RATE_LIMIT_MAX_REQUESTS,
        retryAfter: Math.max(1, Math.ceil(ttl / 1000)),
      }
    } catch (error) {
      console.error('Shared rate limiter unavailable:', error)
      return { unavailable: true as const, limited: false, retryAfter: 60 }
    }
  }

  // Local memory is useful in development only; it is not shared across
  // production instances and must never be treated as production protection.
  if (process.env.NODE_ENV === 'production') {
    return { unavailable: true as const, limited: false, retryAfter: 60 }
  }

  return { ...consumeLocalRateLimit(key), unavailable: false as const }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: 'Request is too large.' }, { status: 413 })
  }

  const limit = await consumeRateLimit(getRateLimitKey(request))
  if (limit.unavailable) {
    return Response.json(
      { error: 'The contact form is temporarily unavailable. Please try again later.' },
      { status: 503, headers: { 'Retry-After': String(limit.retryAfter) } }
    )
  }
  if (limit.limited) {
    return Response.json(
      { error: 'Too many inquiries. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
    )
  }

  let body: Record<string, unknown>
  try {
    if (!request.body) return Response.json({ error: 'Invalid request.' }, { status: 400 })
    const reader = request.body.getReader()
    const chunks: Uint8Array[] = []
    let bytesRead = 0

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytesRead += value.byteLength
      if (bytesRead > MAX_REQUEST_BYTES) {
        await reader.cancel()
        return Response.json({ error: 'Request is too large.' }, { status: 413 })
      }
      chunks.push(value)
    }

    const bodyBytes = new Uint8Array(bytesRead)
    let offset = 0
    for (const chunk of chunks) {
      bodyBytes.set(chunk, offset)
      offset += chunk.byteLength
    }
    body = JSON.parse(new TextDecoder().decode(bodyBytes)) as Record<string, unknown>
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ error: 'Invalid request.' }, { status: 400 })
    }
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Ignore automated submissions without revealing the honeypot to bots.
  if (textValue(body.website) && body.website.trim()) {
    return Response.json({ success: true }, { status: 200 })
  }

  const fullName = textValue(body.fullName) ? body.fullName.trim() : ''
  const company = textValue(body.company) ? body.company.trim() : ''
  const email = textValue(body.email) ? body.email.trim() : ''
  const phone = textValue(body.phone) ? body.phone.trim() : ''
  const message = textValue(body.message) ? body.message.trim() : ''
  const services = Array.isArray(body.services) ? body.services : []
  const phoneDigits = phone.replace(/\D/g, '')

  const isValid =
    fullName.length >= 2 && fullName.length <= 100 &&
    company.length <= 160 &&
    email.length <= 254 && /^\S+@\S+\.\S+$/.test(email) &&
    /^[+\d\s().-]{10,24}$/.test(phone) && phoneDigits.length >= 10 && phoneDigits.length <= 15 &&
    message.length <= 5000 &&
    services.length >= 1 && services.length <= 3 &&
    services.every((service) => typeof service === 'string' && contactServices.has(service))

  if (!isValid) {
    return Response.json({ error: 'Please check the inquiry details and try again.' }, { status: 400 })
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not set')
    return Response.json({ error: 'We could not send your inquiry right now.' }, { status: 500 })
  }

  const safeName = escapeHtml(fullName)
  const safeCompany = escapeHtml(company)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone)
  const safeServices = services.map((service) => escapeHtml(service as string)).join(', ')
  const safeMessage = message ? escapeHtml(message).replace(/\r?\n/g, '<br/>') : 'Not provided'
  const subjectName = fullName.replace(/[\r\n]+/g, ' ')

  try {
    const resend = new Resend(resendApiKey)
    const result = await resend.emails.send({
      from: 'noreply@resend.dev',
      to: 'ignisissolutions@gmail.com',
      subject: `New Contact Inquiry from ${subjectName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1A3BB0; padding: 20px; border-radius: 8px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
          </div>
          <div style="padding: 30px; background-color: #f8f9fa; border-radius: 8px; margin-top: 20px;">
            <h2 style="color: #1f2937; margin-top: 0;">Inquiry Details</h2>
            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2E5DE6;">
              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Company:</strong> ${safeCompany}</p>
              <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
              <p><strong>Phone:</strong> ${safePhone}</p>
              <p><strong>Services:</strong> ${safeServices}</p>
              <p><strong>Message:</strong></p>
              <div style="background-color: #f3f4f6; padding: 10px; border-radius: 5px;">${safeMessage}</div>
            </div>
          </div>
        </div>
      `,
      text: [
        'New Contact Form Submission',
        `Name: ${fullName}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Services: ${services.join(', ')}`,
        `Message:\n${message || 'Not provided'}`,
      ].join('\n'),
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return Response.json({ error: 'We could not send your inquiry right now.' }, { status: 500 })
    }

    return Response.json({ success: true, message: 'Email sent successfully' }, { status: 200 })
  } catch (error) {
    console.error('Email sending error:', error)
    return Response.json({ error: 'We could not send your inquiry right now.' }, { status: 500 })
  }
}
