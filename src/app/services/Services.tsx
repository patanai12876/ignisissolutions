'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Code2,
  Palette,
  Rocket,
  Cloud,
  MessageCircle,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { serviceRoutes } from '@/data/services'


const allServices = [

   {
    id: 'marketing',
    icon: Rocket,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    tagline: 'Campaigns connected to real goals.',
    description:
      'Reach the right audience with a focused plan across search, social, paid campaigns and ongoing performance optimization.',
    includes: [
      'Audience and competitor research',
      'Search and social campaign strategy',
      'Paid advertising setup and management',
      'Content and messaging direction',
      'Monthly performance reporting',
      'Ongoing optimization based on results',
    ],
    idealFor: 'Businesses that need consistent, qualified leads not just traffic.',
    color: 'from-[#6E92F2]/20 to-[#0F2270]/5',
  },
  {
    id: 'social-media',
    icon: MessageCircle,
    title: 'Social Media Management',
    slug: 'social-media-management',
    tagline: 'Your presence, consistently managed.',
    description:
      'Plan and manage a consistent social presence with content, community care, campaigns and reporting aligned to your business goals.',
    includes: [
      'Social media strategy and content calendar',
      'Weekly post creation and scheduling',
      'Community engagement and response management',
      'Campaign planning and execution',
      'Analytics, insights and monthly reporting',
      'Paid social ad management and optimization',
    ],
    idealFor: 'Businesses that need consistent social presence without managing it in-house.',
    color: 'from-[#6E92F2]/20 to-[#0F2270]/5',
  },
   {
    id: 'branding',
    icon: Palette,
    title: 'Branding',
    slug: 'branding',
    tagline: 'Identities people remember and trust.',
    description:
      'Build a recognizable brand system across your positioning, identity, visual guidelines and everyday customer touchpoints.',
    includes: [
      'Brand strategy and positioning',
      'Logo and visual identity system',
      'Color palette and typography guidelines',
      'Brand guideline document',
      'Business collateral (cards, letterhead, etc.)',
      'Social media brand kit',
    ],
    idealFor: 'New businesses building an identity, or existing ones outgrowing theirs.',
    color: 'from-[#1A3BB0]/20 to-[#0F2270]/5',
  },
  {
    id: 'web-dev',
    icon: Code2,
    title: 'Web Development',
    slug: 'web-development',
    tagline: 'Fast, scalable websites and web apps.',
    description:
      'Create responsive websites and web applications designed to load quickly, rank well and represent your business across every device.',
    includes: [
      'Custom-designed, responsive website (not a template)',
      'Next.js / React build for speed and SEO',
      'CMS or code-based content structure, your choice',
      'On-page SEO foundation — metadata, sitemap, semantic HTML',
      'Performance optimization and Core Web Vitals tuning',
      'Deployment and launch support',
    ],
    idealFor: 'Businesses that need a new website or a redesign that actually converts visitors.',
    color: 'from-[#6E92F2]/20 to-[#2E5DE6]/5',
  },
    {
    id: 'saas-development',
    icon: Cloud,
    title: 'SaaS Development',
    slug: 'saas-development',
    tagline: 'Scalable software solutions in the cloud.',
    description:
      'Turn a product idea into a scalable platform with thoughtful product planning, full-stack development, payments and cloud foundations.',
    includes: [
      'Product roadmap and feature prioritization',
      'Full-stack SaaS application development',
      'Multi-tenant architecture setup',
      'Payment and subscription integration',
      'User authentication and role-based access',
      'Cloud deployment and scalability planning',
    ],
    idealFor: 'Entrepreneurs and businesses building their own SaaS product.',
    color: 'from-[#6E92F2]/20 to-[#6E92F2]/5',
  },
   {
    id: 'business-growth',
    icon: TrendingUp,
    title: 'Digital Business Growth',
    slug: 'digital-business-growth',
    tagline: 'Sustainable growth strategy and execution.',
    description:
      'Connect acquisition, conversion and retention into a practical growth plan, guided by clear goals and useful performance insights.',
    includes: [
      'Growth audit and opportunity identification',
      'Customer acquisition strategy',
      'Conversion rate optimization',
      'Customer retention and loyalty programs',
      'Analytics and KPI tracking',
      'Quarterly growth planning and reporting',
    ],
    idealFor: 'Businesses ready to scale and looking for a strategic partner in growth.',
    color: 'from-[#2E5DE6]/20 to-[#0F2270]/5',
  },
 
]

const serviceOrder = serviceRoutes.map(({ slug }) => slug)
const services = serviceOrder.flatMap((slug) => {
  const service = allServices.find((item) => item.slug === slug)
  return service ? [service] : []
})

const serviceCategories = [
  'Marketing & acquisition',
  'Web & product engineering',
  'Brand identity & positioning',
  'Audience & community',
  'Software & platforms',
  'Sustainable growth',
]

export default function Services() {
  return (
    <main className="services-page overflow-x-hidden bg-white text-[#0F2270]">
      {/* PAGE HEADER */}
      <section className="services-hero relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[8%] top-0 h-[25rem] w-[25rem] rounded-full bg-[#2E5DE6]/[0.08] blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(26,59,176,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(26,59,176,0.035)_1px,transparent_1px)] bg-[size:52px_52px]" />
        </div>

        <div className="services-hero-content relative mx-auto max-w-7xl px-6 pb-14 pt-10 lg:pb-16 lg:pt-16">
          <div className="services-hero-layout">
            <div className="services-hero-copy-block">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="services-eyebrow text-xs font-semibold uppercase tracking-[0.18em] text-[#1A3BB0]"
              >
                What We Do
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className="services-title mt-5 max-w-4xl text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl"
              >
                Digital Services for{' '}
                <span className="services-title-highlight text-[#2E5DE6]">Growing Businesses.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="services-intro mt-6 max-w-2xl text-lg leading-relaxed text-[#52617F]"
              >
                Explore a capability to see how it can support your next stage of growth.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-7"
              >
                <Link
                  href="https://wa.me/923025708769"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-button border border-ignisis-blue bg-ignisis-blue px-[21px] text-sm font-medium text-white shadow-[0_9px_22px_rgba(46,93,230,0.22)] transition hover:-translate-y-0.5 hover:border-ignisis-royal hover:bg-ignisis-royal"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Contact us on WhatsApp
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </motion.div>
          </div>
          </div>
        </div>
      </section>

      <section className="service-catalog-section mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-[34px] flex items-end justify-between gap-9 max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-3">
          <div>
            <p className="services-eyebrow text-[13px] font-extrabold uppercase tracking-[.15em] text-ignisis-blue">Our capabilities</p>
            <h2 className="mt-3 max-w-[620px] font-display text-[clamp(34px,4.2vw,52px)] leading-[1.08] tracking-[-.05em] text-ignisis-navy">Everything your next stage needs.</h2>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-[14px]">
          {services.map(({ id, slug, icon: Icon, title, description }, index) => {
            const linkTone = 'border-ignisis-line bg-white'
            const iconTone = 'border-ignisis-line bg-ignisis-ice text-ignisis-blue'
            const indexTone = 'text-[#7885A3]'
            const titleTone = 'text-ignisis-navy'
            const descriptionTone = 'text-ignisis-muted'
            const arrowTone = 'border-ignisis-blue bg-ignisis-blue text-white group-hover:border-ignisis-royal group-hover:bg-ignisis-royal'

            return (
              <motion.div
                key={id}
                className="min-w-0"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (index % 3) * 0.07, duration: 0.45 }}
              >
                <Link href={`/services/${slug}`} className={`group flex h-full min-h-[354px] flex-col items-stretch overflow-hidden rounded-[20px] border px-[23px] pt-[22px] shadow-[0_12px_30px_rgba(15,34,112,0.05)] transition duration-200 hover:-translate-y-[5px] hover:border-[#AFC5F8] hover:shadow-[0_20px_42px_rgba(15,34,112,0.11)] max-[980px]:min-h-[330px] max-[700px]:min-h-[320px] ${linkTone}`}>
                  <span className={`flex min-h-[26px] items-center justify-between pt-0 text-[10px] uppercase tracking-[.13em] ${indexTone}`}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={`mt-[17px] grid h-[50px] w-[50px] place-items-center rounded-2xl border transition-colors ${iconTone}`}><Icon size={21} strokeWidth={1.8} /></span>
                  <span className="mt-[17px] grid gap-2">
                    <span className="text-[9px] font-extrabold uppercase tracking-[.12em] text-ignisis-blue">{serviceCategories[index]}</span>
                    <strong className={`font-display text-[clamp(20px,1.65vw,24px)] font-semibold leading-[1.2] tracking-[-.04em] ${titleTone}`}>{title}</strong>
                    <span className={`line-clamp-3 text-xs leading-[1.7] ${descriptionTone}`}>{description}</span>
                  </span>
                  <span className={`mt-auto flex h-[51px] flex-none items-center justify-between border-t px-[23px] text-xs font-semibold transition-colors group-hover:text-white ${arrowTone} -mx-[23px]`}>
                    <span>Explore {title}</span><ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>
      <section className="border-y border-ignisis-line bg-[#F7F9FC] text-ignisis-navy">
  <div className="mx-auto max-w-7xl px-6 py-[clamp(58px,7vw,82px)]">
    <div className="max-w-[760px] text-left">
      <p className="text-[13px] font-extrabold uppercase tracking-[.15em] text-ignisis-blue">
        How we work
      </p>
      <h2 className="mt-4 font-display text-[clamp(34px,4vw,50px)] font-bold leading-[1.1] tracking-[-.045em] text-ignisis-navy">
        Same process, every service.
      </h2>
      <p className="mt-5 max-w-[680px] leading-relaxed text-ignisis-muted">
        Whether it&apos;s a website, a brand or a software product, every project moves through clear stages so you know what happens next.
      </p>
    </div>

    <div className="relative mt-12">
      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-5">
        {[
          { step: '01', title: 'Discovery call', text: 'We learn your business, goals and the real problem behind the request.' },
          { step: '02', title: 'Proposal & scope', text: 'You get a clear scope, timeline and cost no vague estimates.' },
          { step: '03', title: 'Design & build', text: 'Design, development and content are built together, not in isolation.' },
          { step: '04', title: 'Review & refine', text: 'You review real progress at each milestone, not just at the end.' },
          { step: '05', title: 'Launch & support', text: 'We launch with you and stay reachable for what comes after.' },
        ].map(({ step, title, text }, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative flex min-h-[230px] gap-4 rounded-[18px] border border-ignisis-line bg-white p-[22px_18px] shadow-[0_10px_28px_rgba(15,34,112,0.04)] lg:flex-col lg:gap-0 max-[700px]:min-h-0 max-[700px]:p-[18px]"
          >
        <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ignisis-blue text-sm font-bold text-white shadow-[0_8px_20px_rgba(46,93,230,0.2)]">
              {step}
            </span>
            <div className="pt-1 lg:pt-5">
              <h3 className="font-semibold text-ignisis-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ignisis-muted">
                {text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
      </section>

      {/* FINAL CTA */}
      <section className="services-final-cta bg-white px-[38px] pb-[76px] pt-[10px] max-[760px]:px-6 max-[760px]:pb-[60px] max-[620px]:px-5 max-[620px]:pb-[52px]">
        <div className="relative isolate mx-auto flex min-h-[270px] max-w-[1244px] items-center justify-between gap-[38px] overflow-hidden rounded-3xl bg-ignisis-royal px-[58px] py-[52px] text-white max-[900px]:px-[34px] max-[760px]:min-h-0 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[22px] max-[620px]:rounded-[21px] max-[620px]:px-[23px] max-[620px]:py-[32px]">
          <div className="pointer-events-none absolute right-[10%] top-[-260px] z-0 h-[360px] w-[360px] rounded-full border border-[#AFC5F8]/20 shadow-[0_0_0_40px_rgba(175,197,248,0.04),0_0_0_80px_rgba(175,197,248,0.025)]" aria-hidden="true" />
          <div className="relative z-10 max-w-[770px]">
            <p className="text-[13px] font-extrabold uppercase tracking-[.15em] text-white">Ready when you are</p>
            <h2 className="mt-[15px] font-display text-[clamp(32px,4.5vw,52px)] font-normal leading-[1.06] tracking-[-.055em] !text-white">
              Not sure what to tackle first?
            </h2>
            <p className="mt-3 max-w-[680px] text-base leading-[1.65] text-[#E6EDFD]">Share where you want your business to go. We&apos;ll help shape a clear digital plan to get you there.</p>
          </div>
          <div className="relative z-10 grid min-w-[220px] gap-2.5 max-[620px]:w-full">
            <Link href="/contact" className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-button border border-white bg-white px-[21px] text-sm font-normal text-ignisis-navy shadow-[0_12px_25px_rgba(0,0,0,0.14)] transition hover:-translate-y-0.5 hover:bg-[#E6EDFD]">
              Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
