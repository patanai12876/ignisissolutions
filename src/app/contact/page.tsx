'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ChevronDown,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { type FormEvent, useState } from 'react'
import { serviceRoutes } from '@/data/services'

const serviceOptions = [...serviceRoutes.map(({ title }) => title), 'Other']

const contactChannels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ignisissolutions@gmail.com',
    href: 'mailto:ignisissolutions@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '+92 302 5708769',
    href: 'https://wa.me/923025708769',
  },
  {
    icon: MapPin,
    label: 'Based in',
    value: '280 N Block, Model Town, Lahore, 54700',
    href: 'https://share.google/itFvKMDfFLku5SgrU',
  },
]

type FormState = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  function validate(): boolean {
    const next: Partial<FormState> = {}
    const name = form.name.trim()
    const email = form.email.trim()
    const phone = form.phone.trim()
    const company = form.company.trim()
    const message = form.message.trim()
    const phoneDigits = phone.replace(/\D/g, '')

    if (name.length < 2 || name.length > 100) next.name = 'Enter a name between 2 and 100 characters.'
    if (email.length > 254 || !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email.'
    if (!/^[+\d\s().-]{10,24}$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) next.phone = 'Enter a valid phone number with 10 to 15 digits.'
    if (company.length > 160) next.company = 'Business name must be 160 characters or fewer.'
    if (!form.service) next.service = 'Select a service.'
    if (message.length > 5000) next.message = 'Project details must be 5000 characters or fewer.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return

    const websiteTrap = (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
    setStatus('submitting')
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          services: [form.service],
          message: form.message,
          website: websiteTrap,
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error('Contact submit error', err)
      setStatus('error')
    }
  }

  return (
    <main className="contact-page overflow-x-hidden bg-white pt-20 lg:pt-24 text-[#071039]">
      {/* PAGE HEADER */}
      <section className="contact-hero relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[8%] top-0 h-[24rem] w-[24rem] rounded-full bg-[#2E5DE6]/15 blur-[120px]" />
          <div className="absolute right-[-6rem] top-6 h-[26rem] w-[26rem] rounded-full bg-[#2E5DE6]/10 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-10 lg:pb-16 lg:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AFC5F8]"
          >
            Let&apos;s Talk
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 max-w-3xl text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl"
          >
            Contact Ignisis  {' '}
            <span className="bg-gradient-to-r from-[#AFC5F8] via-[#6E92F2] to-[#6E92F2] bg-clip-text text-transparent">
              Solutions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
          >
          Tell us what you&apos;re trying to build, improve or grow.
          </motion.p>
        </div>
      </section>

      {/* FORM + CONTACT INFO */}
      <section className="contact-form-section mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* FORM CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8"
          >
            {status === 'success' ? (
              <div role="status" aria-live="polite" className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2E5DE6]/15 text-[#AFC5F8]">
                  <Check size={26} />
                </div>
                <h3 className="mt-6 text-2xl font-bold">Message sent.</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                  Thanks for reaching out we&apos;ll review your message and
                  get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#AFC5F8] transition hover:text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* honeypot — hidden from real users, catches bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-full-name" className="text-sm font-medium text-slate-300">
                      Full name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={100}
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-full-name-error' : undefined}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#071039] outline-none transition placeholder:text-[#707A91] focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                        errors.name ? 'border-red-400/60' : 'border-[#D5DBEA]'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p id="contact-full-name-error" className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-sm font-medium text-slate-300">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#071039] outline-none transition placeholder:text-[#707A91] focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                        errors.email ? 'border-red-400/60' : 'border-[#D5DBEA]'
                      }`}
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="text-sm font-medium text-slate-300">
                      Company / business <span className="text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      maxLength={160}
                      value={form.company}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'contact-company-error' : undefined}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#071039] outline-none transition placeholder:text-[#707A91] focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                        errors.company ? 'border-red-400/60' : 'border-[#D5DBEA]'
                      }`}
                      placeholder="Business name"
                    />
                    {errors.company && (
                      <p id="contact-company-error" className="mt-1.5 text-xs text-red-400">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="text-sm font-medium text-slate-300">
                      Phone number <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      maxLength={24}
                      value={form.phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#071039] outline-none transition placeholder:text-[#707A91] focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                        errors.phone ? 'border-red-400/60' : 'border-[#D5DBEA]'
                      }`}
                      placeholder="+92 302 5708769"
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="text-sm font-medium text-slate-300">
                    Service of interest <span className="text-red-400">*</span>
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="contact-service"
                      required
                      value={form.service}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'contact-service-error' : undefined}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-12 text-sm text-[#071039] outline-none transition focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                        errors.service ? 'border-red-400/60' : 'border-[#D5DBEA]'
                      }`}
                    >
                      <option value="" className="bg-white text-[#707A91]">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} className="bg-white text-[#071039]">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                  {errors.service && (
                    <p id="contact-service-error" className="mt-1.5 text-xs text-red-400">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-slate-300">
                    Project details <span className="text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={5000}
                    value={form.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`mt-2 w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-[#071039] outline-none transition placeholder:text-[#707A91] focus:border-[#2E5DE6] focus:ring-2 focus:ring-[#2E5DE6]/15 ${
                      errors.message ? 'border-red-400/60' : 'border-[#D5DBEA]'
                    }`}
                    placeholder="What are you trying to build, fix or improve?"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-sm text-red-400">
                    Something went wrong sending your message. Please try again
                    or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E5DE6] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1A3BB0] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <Send size={17} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* CONTACT INFO SIDE */}
          <div className="space-y-5">
            {contactChannels.map(({ icon: Icon, label, value, href }, index) => {
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={href ? { y: -4 } : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#2E5DE6]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2E5DE6]/15 text-[#AFC5F8]">
                    <Icon size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">{value}</p>
                  </div>
                </motion.div>
              )

              return href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="rounded-2xl border border-[#2E5DE6]/20 bg-[#2E5DE6]/5 p-5"
            >
              <div className="flex items-center gap-3">
                <Clock size={17} className="text-[#AFC5F8]" />
                <p className="text-sm font-semibold">Response time</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                We reply to every inquiry within one business day usually
                sooner.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
            >
              <div className="flex items-center gap-3">
                <MessageCircle size={17} className="text-[#AFC5F8]" />
                <p className="text-sm font-semibold">Not ready to commit?</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A quick message is enough. We&apos;ll help you figure out
                scope and next steps together.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#AFC5F8] transition hover:text-white"
              >
                Browse our services <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OFFICE LOCATION */}
      <section className="contact-office-section mx-auto max-w-7xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]"
        >
          <div className="px-6 pb-6 pt-8 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AFC5F8]">
              Lahore Office
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Visit Ignisis Solutions in Lahore.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              280 N Block, Model Town, Lahore, 54700, Pakistan.
            </p>
          </div>

          <div className="relative aspect-[16/8] min-h-[280px] w-full border-y border-white/10 bg-[#0F2270]">
            <iframe
              title="Ignisis Solutions office location in Lahore"
              src="https://www.google.com/maps?q=Ignisis%20Solutions%2C%20280%20N%20Block%2C%20Model%20Town%2C%20Lahore&output=embed"
              className="absolute inset-0 h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="px-6 py-4 sm:px-8">
            <a
              href={contactChannels[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#AFC5F8] transition hover:text-white"
            >
              Open in Google Maps <ArrowRight size={15} />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
