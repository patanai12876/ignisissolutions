'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BarChart3, Check, ChevronLeft, ChevronRight, Code2, ExternalLink, Sparkles, X } from 'lucide-react'
import Testimonials from '@/components/home/Testimonials'
import { projects as portfolioProjects } from '@/data/portfolio'
import type { Project } from '@/types'

const services = [
  {
    icon: Code2,
    number: '01',
    title: 'Web Development',
    body: 'Build a clear, useful online experience that helps customers understand your offer and take action.',
    deliverables: ['Business websites', 'E-commerce stores', 'Custom web applications'],
    link: '/services/web-development',
    label: 'Explore web development',
    featured: true,
  },
  {
    icon: BarChart3,
    number: '02',
    title: 'Digital Marketing',
    body: 'Reach the right people and turn more of your online attention into meaningful opportunities.',
    deliverables: ['Search engine optimization', 'Google & Meta ad campaigns', 'Social media marketing'],
    link: '/services/digital-marketing',
    label: 'Explore digital marketing',
    featured: false,
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Branding',
    body: 'Create a consistent, memorable identity that communicates what makes your business different.',
    deliverables: ['Brand strategy', 'Visual identity systems', 'Digital brand assets'],
    link: '/services/branding',
    label: 'Explore branding',
    featured: false,
  },
]
const projects = ['char-ember', 'evoo-one', 'Seco']
  .map((id) => portfolioProjects.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project))
const faqs = [
  ['What type of businesses do you work with?', 'We work with startups, small-to-medium businesses and established companies that need a stronger website, brand, software product or digital growth strategy.'],
  ['Do you provide digital marketing services in Lahore?', 'Yes. Ignisis Solutions provides SEO, Google Ads, Meta Ads and digital marketing services for businesses in Lahore and across Pakistan.'],
  ['Do you work with international clients?', 'Yes. Although Ignisis Solutions is based in Lahore, Pakistan, we work and collaborate with international clients remotely.'],
  ['Do you build custom websites and software?', 'Yes. We develop modern websites, e-commerce platforms and custom software solutions tailored to each business and its goals.'],
]
const capabilities = [
  ['✦', 'Business Strategy'], ['</>', 'Web Development'], ['⌕', 'SEO & Growth'], ['↗', 'Digital Marketing'], ['◉', 'Branding & Design'], ['▯', 'Mobile Experiences'],
]

export default function Home() {
  const [activeServiceCard, setActiveServiceCard] = useState<string | null>(null)
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null)
  const [activeCaseImage, setActiveCaseImage] = useState(0)
  const reduceMotion = useReducedMotion()
  const caseModalRef = useRef<HTMLElement>(null)
  const caseCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!activeCaseStudy) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    caseCloseRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCaseStudy(null)
        return
      }
      if (event.key !== 'Tab' || !caseModalRef.current) return
      const focusable = Array.from(caseModalRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        caseModalRef.current.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !caseModalRef.current.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !caseModalRef.current.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [activeCaseStudy])
  return <MotionConfig reducedMotion="user"><main className="home-theme" id="top">
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,rgba(46,93,230,0.09),transparent_52%),#fff]">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-250px] top-[-440px] z-0 h-[620px] w-[620px] rounded-full border border-ignisis-blue/[0.09] shadow-[0_0_0_44px_rgba(46,93,230,0.022),0_0_0_92px_rgba(46,93,230,0.014)]" />
      <div className="relative z-10 mx-auto grid min-h-[570px] max-w-[1320px] place-items-center px-[38px] py-[76px] max-[700px]:min-h-0 max-[700px]:px-7 max-[700px]:py-[68px] max-[480px]:px-5 max-[480px]:py-[55px]">
        <motion.div className="mx-auto max-w-[1000px] text-center" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <span className="inline-flex items-center text-[13px] font-extrabold uppercase tracking-[.15em] text-ignisis-royal max-[480px]:text-[11px]">Digital agency for modern businesses</span>
          <h1 aria-label="Marketing and websites that bring you real customers" className="mx-auto mt-[23px] max-w-[1000px] font-display text-[clamp(42px,5.3vw,76px)] font-bold leading-[1.04] tracking-[-.065em] text-[#071039] max-[480px]:mt-5 max-[480px]:text-[clamp(38px,11vw,54px)]">Marketing &amp; websites that bring you <span className="text-ignisis-blue">real customers</span></h1>
          <p className="mx-auto mt-5 max-w-[680px] text-lg leading-[1.8] text-[#5F6984] max-[480px]:text-base">Ignisis Solutions is a Lahore-based digital agency helping businesses build powerful digital experiences, reach the right audience, and achieve sustainable growth.</p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3 max-[480px]:gap-[9px]">
            <Link className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-button border border-transparent bg-ignisis-blue px-[27px] text-sm font-medium text-white shadow-[0_9px_22px_rgba(46,93,230,0.28)] transition hover:-translate-y-0.5 hover:bg-ignisis-royal hover:shadow-[0_13px_28px_rgba(46,93,230,0.34)] max-[480px]:min-h-12 max-[480px]:px-[21px] max-[480px]:text-xs" href="/contact">Request Free Audit <span aria-hidden="true">↗</span></Link>
            <Link className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-button border border-[#D7DEEC] bg-white px-[27px] text-sm font-medium text-[#071039] transition hover:border-[#6E92F2] hover:bg-[#F7F9FF] max-[480px]:min-h-12 max-[480px]:px-[21px] max-[480px]:text-xs" href="/portfolio">View Our Work <span aria-hidden="true">→</span></Link>
          </div>
          <div className="mt-[23px] flex items-center justify-center gap-[9px] text-[13px] text-[#68728B] max-[480px]:text-xs"><span className="grid h-[19px] w-[19px] place-items-center rounded-full bg-ignisis-ice text-ignisis-royal"><Check size={13} /></span>One connected team for your next stage of growth.</div>
        </motion.div>
      </div>
    </section>

    <section className="service-marquee" aria-label="Ignisis Solutions services"><span className="sr-only">Business Strategy, Web Development, SEO and Growth, Digital Marketing, Branding and Design, Mobile Experiences.</span><div className="marquee-track" aria-hidden="true">{[0, 1].map((set) => <div className="marquee-set" key={set}>{capabilities.map(([icon, label], i) => <Fragment key={`${label}-${i}`}><span className="marquee-item"><span className="marquee-icon">{icon}</span>{label}</span><span className="marquee-separator">/</span></Fragment>)}</div>)}</div></section>

    <section className="bg-white px-[38px] py-[104px] max-[767px]:px-7 max-[767px]:py-[78px] max-[620px]:px-5 max-[620px]:py-[67px]" id="services">
      <div className="mx-auto max-w-[1244px]">
        <motion.div
          className="mb-[34px] flex items-end justify-between gap-9 max-[700px]:mb-[22px] max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-3"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading mb-[42px] max-[700px]:mb-0">
            <span className="eyebrow">One partner. Three ways to grow.</span>
            <h2>What your business needs to move forward</h2>
          </div>
          <Link className="mb-[50px] inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-ignisis-royal transition hover:text-ignisis-blue hover:underline max-[700px]:mb-1" href="/services">View all services <span aria-hidden="true">→</span></Link>
        </motion.div>
        <div className="mt-10 grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-[14px]">
          {services.map(({ icon: Icon, number, title, body, deliverables, link, label }, index) => (
            <motion.article
              className="min-w-0 [perspective:1400px]"
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div
                className="group relative h-[390px] w-full [perspective:1400px] max-[700px]:h-[360px]"
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActiveServiceCard(title) }}
                onPointerLeave={(event) => { if (event.pointerType === 'mouse') setActiveServiceCard((current) => current === title ? null : current) }}
              >
                <div className={`absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${activeServiceCard === title ? '[transform:rotateY(180deg)]' : ''}`}>
                  <button type="button" data-service-front={number} className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-hidden rounded-[20px] border border-ignisis-line bg-[radial-gradient(ellipse_at_50%_100%,rgba(46,93,230,0.09),transparent_64%),#fff] px-6 text-center shadow-[0_16px_42px_rgba(15,34,112,0.07)] transition duration-300 hover:border-[#AFC5F8] hover:shadow-[0_22px_48px_rgba(15,34,112,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ignisis-blue [backface-visibility:hidden]" aria-expanded={activeServiceCard === title} onClick={() => setActiveServiceCard(title)}>
                    <span className="absolute left-6 top-6 text-[11px] font-bold tracking-[.14em] text-[#8390AD]" aria-hidden="true">{number}</span>
                    <span className="font-display text-[clamp(25px,2.5vw,36px)] font-semibold leading-tight tracking-[-.045em] text-ignisis-navy">{title}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-ignisis-line bg-white text-ignisis-blue transition group-hover:bg-ignisis-blue group-hover:text-white" aria-hidden="true">↗</span>
                  </button>
                  <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[20px] border border-[#C8D6F5] bg-[linear-gradient(145deg,#fff,#F3F6FF)] p-6 shadow-[0_18px_44px_rgba(15,34,112,0.11)] [backface-visibility:hidden] [transform:rotateY(180deg)] max-[700px]:p-5" aria-hidden={activeServiceCard !== title}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-ignisis-line bg-ignisis-ice text-ignisis-blue"><Icon size={21} aria-hidden="true" /></span>
                    <button type="button" tabIndex={activeServiceCard === title ? 0 : -1} className="rounded-button border border-ignisis-line bg-white px-3 py-2 text-xs font-medium text-ignisis-navy transition hover:border-ignisis-blue hover:text-ignisis-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-ignisis-blue" onClick={() => { setActiveServiceCard(null); document.querySelector<HTMLButtonElement>(`[data-service-front="${number}"]`)?.focus() }} aria-label={`Close ${title} details`}>Back</button>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-tight tracking-[-.035em] text-ignisis-navy">{title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#59657A]">{body}</p>
                  <ul className="mt-4 grid gap-2 border-t border-[#E5EAF3] pt-3 text-xs leading-snug text-[#35415C]" aria-label={`${title} services`}>
                    {deliverables.map((deliverable) => <li className="flex items-start gap-2" key={deliverable}><Check size={15} className="mt-0.5 shrink-0 text-ignisis-blue" aria-hidden="true" /><span>{deliverable}</span></li>)}
                  </ul>
                  <Link tabIndex={activeServiceCard === title ? 0 : -1} className="mt-auto inline-flex min-h-[42px] items-center justify-center gap-2 rounded-button border border-ignisis-royal bg-ignisis-royal px-4 text-xs font-medium text-white transition hover:border-ignisis-navy hover:bg-ignisis-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ignisis-blue" href={link}>{label} <span aria-hidden="true">↗</span></Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="sheep-crossing relative left-1/2 -mb-[130px] mt-6 h-[206px] w-screen -translate-x-1/2 overflow-hidden" role="region" aria-label="A sheep inviting you to work with Ignisis">
          <motion.div className={`sheep-runner absolute left-0 top-1/2 flex w-[190px] -translate-y-1/2 flex-col items-center gap-1 ${reduceMotion ? 'sheep-runner-static' : ''}`}>
            <Link className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-button border border-ignisis-blue bg-ignisis-blue px-4 text-xs font-medium text-white shadow-[0_10px_28px_rgba(15,34,112,0.14)] transition hover:border-ignisis-royal hover:bg-ignisis-royal" href="/contact">Baa! Work with us <span aria-hidden="true">↗</span></Link>
            <svg className="h-[68px] w-[88px]" viewBox="0 0 100 78" fill="none" aria-hidden="true">
              <path d="M19 43c-8-2-11-10-7-15" stroke="#D2A45E" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="46" cy="47" rx="29" ry="17" fill="#F7F9FF" stroke="#C6D5EF" strokeWidth="1.5" />
              <circle cx="25" cy="42" r="9" fill="#fff" stroke="#D8E2F2" /><circle cx="31" cy="34" r="10" fill="#fff" stroke="#D8E2F2" /><circle cx="42" cy="30" r="10" fill="#fff" stroke="#D8E2F2" /><circle cx="54" cy="31" r="10" fill="#fff" stroke="#D8E2F2" /><circle cx="63" cy="38" r="9" fill="#fff" stroke="#D8E2F2" /><circle cx="60" cy="49" r="9" fill="#fff" stroke="#D8E2F2" /><circle cx="47" cy="55" r="8" fill="#fff" stroke="#D8E2F2" />
              <g className="sheep-legs sheep-legs-back"><path d="M33 57v12m15-12v12" stroke="#D2A45E" strokeWidth="5" strokeLinecap="round" /><path d="M30 69h6m9 0h6" stroke="#0F2270" strokeWidth="3" strokeLinecap="round" /></g>
              <g className="sheep-legs sheep-legs-front"><path d="M57 55v14m13-17v17" stroke="#D2A45E" strokeWidth="5" strokeLinecap="round" /><path d="M54 69h6m7 0h6" stroke="#0F2270" strokeWidth="3" strokeLinecap="round" /></g>
              <path d="M67 32c1-8 7-13 14-11 7 1 11 8 10 15-1 8-6 13-13 13-8 0-13-6-12-17Z" fill="#D9B17A" stroke="#B98F57" strokeWidth="1.4" />
              <path d="M69 28c-7-7-14-4-13 2 3 4 8 4 13-2Z" fill="#F1D3DA" stroke="#B98F57" strokeWidth="1.2" />
              <path d="M79 26c4-7 10-5 11 0-2 4-6 5-11 3Z" fill="#F1D3DA" stroke="#B98F57" strokeWidth="1.2" />
              <circle cx="76" cy="35" r="3.1" fill="#fff" /><circle cx="77" cy="35" r="1.8" fill="#0F2270" /><circle cx="77.6" cy="34.4" r=".65" fill="#fff" />
              <ellipse cx="83" cy="42" rx="7" ry="5" fill="#F7DDCE" /><circle cx="88" cy="41" r="1.35" fill="#0F2270" />
              <circle cx="80" cy="45" r="2.2" fill="#F0A9B9" opacity=".62" />
              <path d="M81 47q3 3 6 0" stroke="#704F4B" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="68" cy="25" r="5" fill="#fff" stroke="#D8E2F2" /><circle cx="74" cy="22" r="5" fill="#fff" stroke="#D8E2F2" /><circle cx="80" cy="24" r="4.5" fill="#fff" stroke="#D8E2F2" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="section work-section" id="work">
      <div className="section-inner">
        <motion.div className="work-heading-row" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5 }}>
          <div className="section-heading"><span className="eyebrow">Selected website projects</span><h2>Websites built for growth.</h2></div>
          <Link className="text-link" href="/portfolio">See complete portfolio <span>↗</span></Link>
        </motion.div>
        <div className="mt-12 grid grid-cols-2 items-stretch gap-7 max-[800px]:grid-cols-1 max-[800px]:gap-6">
          {projects.map((project, index) => (
            <motion.article className={`group min-w-0 overflow-hidden rounded-[22px] border border-ignisis-line bg-white shadow-[0_14px_38px_rgba(15,34,112,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#B9C9EE] hover:shadow-[0_24px_54px_rgba(15,34,112,0.13)] ${index === 0 ? 'col-span-2 grid grid-cols-[1.4fr_0.8fr] max-[800px]:col-span-1 max-[800px]:grid-cols-1' : ''}`} key={project.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <button type="button" className="group/image relative block min-h-[250px] w-full overflow-hidden border-0 bg-[#F2F4F7] p-0 text-left max-[800px]:min-h-0" onClick={() => { setActiveCaseStudy(project); setActiveCaseImage(0) }} aria-label={`Open ${project.title} case study`}>
                <Image className="h-full min-h-[250px] w-full object-cover object-top transition duration-700 group-hover/image:scale-[1.035] max-[800px]:aspect-[1.65] max-[800px]:min-h-0" src={project.thumbnail.trim()} alt={`${project.title} website preview`} width={1200} height={760} loading="lazy" />
                <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/90 text-ignisis-navy shadow-md"><ExternalLink size={17} aria-hidden="true" /></span>
              </button>
              <div className="flex flex-col items-start p-6 sm:p-8">
                <span className="text-[10px] font-bold uppercase tracking-[.14em] text-ignisis-royal">{project.category === 'web' ? 'WEB DEVELOPMENT' : project.category.toUpperCase()}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-.04em] text-[#071039]">{project.title.split(' - ')[0].split(' – ')[0]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ignisis-muted">{project.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
                  <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-button bg-ignisis-blue px-4 text-sm font-medium text-white transition hover:bg-ignisis-royal" onClick={() => { setActiveCaseStudy(project); setActiveCaseImage(0) }}>View case study <ArrowUpRight size={16} /></button>
                  {project.liveUrl && <a className="inline-flex items-center gap-1.5 text-sm font-medium text-ignisis-navy transition hover:text-ignisis-blue hover:underline" href={project.liveUrl.trim()} target="_blank" rel="noopener noreferrer">Live website <ExternalLink size={14} /> </a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="section why-choose" id="why-choose"><div className="section-inner why-inner grid grid-cols-[.8fr_1.2fr] items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-8">
      <motion.div className="relative isolate mx-auto grid min-h-[430px] w-full max-w-[440px] place-items-center max-[900px]:min-h-[340px]" aria-hidden="true" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .65 }}>
        <span className="absolute left-1/2 top-1/2 -z-10 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(46,93,230,0.32),rgba(46,93,230,0.10)_52%,transparent_74%)] blur-2xl" />
        <Image className="relative z-10 h-auto max-h-[430px] w-auto max-w-full object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.23)] max-[900px]:max-h-[340px]" src="/mascot.png" alt="" width={992} height={1086} loading="lazy" />
      </motion.div>
      <div className="relative z-10 min-w-0">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5 }}><span className="eyebrow">Why choose Ignisis</span><h2>One team. A clearer way forward.</h2></motion.div>
        <div className="why-points">{[['01','One connected team','Web, SEO, marketing and branding together.'],['02','Focused on your goals','A plan shaped around your business and audience.'],['03','Ready to grow with you','Digital foundations built to evolve.']].map(([number, title, body], index) => <motion.article className="why-point" key={number} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.09 }}><span>{number}</span><h3>{title}</h3><p>{body}</p></motion.article>)}</div>
      </div>
    </div></section>

    <Testimonials />

    <section className="section results-section" id="impact"><div className="section-inner">
      <motion.div className="results-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .5 }}><span className="eyebrow">Built to make an impact</span><h2>Digital work with purpose.</h2><p>Every project is different. We focus on the outcomes that move each business forward.</p></motion.div>
      <div className="results-cards">{[
        ['01 / VISIBILITY','Be easier to find','SEO and marketing that help the right people discover your business.','visibility'],
        ['02 / DEMAND','Turn attention into action','Clear campaigns and experiences that give customers a reason to respond.','demand'],
        ['03 / EXPERIENCE','Make every visit count','Useful, considered websites designed around real customer needs.','experience'],
        ['04 / TRUST','Show what makes you different','A consistent brand presence that helps customers choose with confidence.','trust'],
      ].map(([eyebrow, title, body, style], index) => <article className={`result-card result-card--${style}`} key={eyebrow}><span className="result-card-eyebrow">{eyebrow}</span><div className="result-card-mark" aria-hidden="true">{['↗','◎','⌘','✳'][index]}</div><h3>{title}</h3><p>{body}</p><span className="result-card-arrow" aria-hidden="true">↗</span></article>)}</div>
    </div></section>

    <section className="section faq" id="faq"><div className="section-inner faq-layout"><motion.div className="section-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5 }}><span className="eyebrow">Before we start</span><h2>Questions clients usually ask.</h2></motion.div><div className="faq-list">{faqs.map(([question, answer], index) => <motion.details key={question} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }}><summary>{question}</summary><p>{answer}</p></motion.details>)}</div></div></section>

    <section className="final-cta" id="contact"><motion.div className="cta-panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}><div className="cta-copy"><span className="eyebrow">Ready when you are</span><h2>Let’s create something your business can grow with.</h2><p>Tell us what you want to build, improve or launch. We’ll help you find the right next step.</p></div><div className="cta-actions"><Link className="button cta-button" href="/contact">Discuss Your Project <span>↗</span></Link><Link className="button cta-outline" href="/contact">Request a Free Audit <span>→</span></Link></div></motion.div></section>

    <AnimatePresence>
      {activeCaseStudy && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071039]/50 p-2 sm:p-4" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveCaseStudy(null) }}>
          <motion.section ref={caseModalRef} tabIndex={-1} className="relative flex max-h-[94dvh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-[#dce4f4] bg-white text-[#071039] shadow-[0_28px_90px_rgba(7,16,57,0.24)] sm:rounded-3xl" role="dialog" aria-modal="true" aria-labelledby="home-case-title" initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: .98 }} transition={{ duration: .22 }}>
            <header className="flex items-center justify-between gap-4 border-b border-[#e5eaf3] bg-white px-4 py-3.5 sm:px-7 sm:py-4"><div className="min-w-0 pr-4"><span className="text-[10px] font-bold uppercase tracking-[.16em] text-[#2E5DE6] sm:text-[11px]">Case study · Web development</span><h2 id="home-case-title" className="mt-1 truncate text-base font-bold text-[#0F2270] sm:text-xl">{activeCaseStudy.title}</h2></div><button ref={caseCloseRef} type="button" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dce4f4] bg-white text-[#0F2270] transition hover:border-[#2E5DE6] hover:bg-[#f7f9ff]" onClick={() => setActiveCaseStudy(null)} aria-label="Close case study"><X size={20} /></button></header>
            <div className="min-h-0 flex-1 overflow-y-auto bg-white">
              <div className="grid min-w-0 gap-5 p-4 sm:p-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:p-7">
                <section className="min-w-0">
                  <div className="mb-4 flex items-center justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#1A3BB0] sm:text-[11px]">Project gallery</p><p className="mt-1 text-xs text-[#71809e]">Screenshot {activeCaseImage + 1} of {activeCaseStudy.images.length}</p></div>{activeCaseStudy.images.length > 1 && <div className="flex gap-2"><button type="button" onClick={() => setActiveCaseImage((current) => (current === 0 ? activeCaseStudy.images.length - 1 : current - 1))} aria-label="Previous project screenshot" className="grid h-9 w-9 place-items-center rounded-full border border-[#dce4f4] text-[#1A3BB0] hover:border-[#2E5DE6]"><ChevronLeft size={18} /></button><button type="button" onClick={() => setActiveCaseImage((current) => (current + 1) % activeCaseStudy.images.length)} aria-label="Next project screenshot" className="grid h-9 w-9 place-items-center rounded-full border border-[#dce4f4] text-[#1A3BB0] hover:border-[#2E5DE6]"><ChevronRight size={18} /></button></div>}</div>
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#dce4f4] bg-[#f7f9ff]"><Image fill src={(activeCaseStudy.images[activeCaseImage] || activeCaseStudy.thumbnail).trim()} alt={`${activeCaseStudy.title} screenshot ${activeCaseImage + 1}`} sizes="(max-width: 1024px) 100vw, 55vw" className="object-contain" /></div>
                  {activeCaseStudy.images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto pb-1">{activeCaseStudy.images.map((image, imageIndex) => <button key={`${image}-${imageIndex}`} type="button" onClick={() => setActiveCaseImage(imageIndex)} aria-label={`Show screenshot ${imageIndex + 1}`} aria-current={imageIndex === activeCaseImage} className={`relative aspect-video w-20 shrink-0 overflow-hidden rounded-lg border sm:w-28 ${imageIndex === activeCaseImage ? 'border-[#2E5DE6] ring-2 ring-[#2E5DE6]/15' : 'border-[#dce4f4] opacity-75 hover:opacity-100'}`}><Image fill src={image.trim()} alt="" sizes="112px" className="object-cover" /></button>)}</div>}
                  <p className="mt-4 text-sm leading-6 text-[#52617f] sm:text-base">{activeCaseStudy.description}</p>
                </section>
                <section className="grid min-w-0 content-start gap-3 sm:gap-4">
                  <article className="min-w-0 rounded-2xl border border-[#dce4f4] bg-[#fbfcff] p-4 sm:p-5"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#2E5DE6] sm:text-[11px]">The challenge</p><p className="mt-2.5 text-sm leading-6 text-[#33446c]">{activeCaseStudy.caseStudy.challenge}</p></article>
                  <article className="min-w-0 rounded-2xl border border-[#dce4f4] bg-[#fbfcff] p-4 sm:p-5"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#2E5DE6] sm:text-[11px]">The approach</p><p className="mt-2.5 text-sm leading-6 text-[#33446c]">{activeCaseStudy.caseStudy.solution}</p></article>
                  <article className="min-w-0 rounded-2xl border border-[#dce4f4] bg-[#fbfcff] p-4 sm:p-5"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#2E5DE6] sm:text-[11px]">Delivered</p><p className="mt-2.5 text-sm leading-6 text-[#33446c]">{activeCaseStudy.caseStudy.result}</p></article>
                  <article className="min-w-0 rounded-2xl border border-[#dce4f4] bg-[#fbfcff] p-4 sm:p-5"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#2E5DE6] sm:text-[11px]">Technologies</p><div className="mt-3 flex flex-wrap gap-2">{activeCaseStudy.techStack.map((technology) => <span key={technology} className="rounded-full border border-[#dce4f4] bg-white px-3 py-1.5 text-xs font-medium text-[#52617f]">{technology}</span>)}</div></article>
                  {activeCaseStudy.liveUrl && <a className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-button bg-[#2E5DE6] px-5 text-sm font-medium text-white transition hover:bg-[#1A3BB0]" href={activeCaseStudy.liveUrl.trim()} target="_blank" rel="noopener noreferrer">Visit live website <ExternalLink size={15} /></a>}
                </section>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  </main></MotionConfig>
}
