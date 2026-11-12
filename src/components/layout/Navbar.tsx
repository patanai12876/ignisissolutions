'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Menu } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { serviceRoutes } from '@/data/services'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

const serviceLinks = serviceRoutes.map(({ slug, title }) => ({
  href: `/services/${slug}`,
  label: title,
}))

const desktopLinkClass = 'relative py-2.5 transition-colors duration-200 hover:text-ignisis-royal focus-visible:text-ignisis-royal after:absolute after:inset-x-0 after:bottom-[3px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#6E92F2] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:text-[#071039] aria-[current=page]:before:absolute aria-[current=page]:before:bottom-0 aria-[current=page]:before:left-1/2 aria-[current=page]:before:h-1 aria-[current=page]:before:w-1 aria-[current=page]:before:-translate-x-1/2 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-ignisis-blue'
const mobileLinkClass = 'rounded-[9px] px-3 py-3 text-[13px] font-semibold text-[#111A3A] transition-colors hover:bg-[#F8FAFF] hover:text-ignisis-royal'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  return <header className="site-header sticky top-0 z-20 bg-white/[.96] py-1.5 max-[900px]:py-[5px]">
    <div className="mx-auto flex min-h-[58px] w-[calc(100%-42px)] max-w-[1440px] items-center justify-between gap-[34px] rounded-[18px] border border-[#071039]/10 bg-white px-[clamp(22px,3.8vw,58px)] shadow-[0_5px_18px_rgba(7,16,57,0.045)] max-[900px]:w-[calc(100%-24px)] max-[900px]:rounded-2xl max-[900px]:px-[17px]">
      <Link className="inline-flex shrink-0 items-center" href="/" aria-label="Ignisis Solutions home"><Image className="block h-auto w-[160px] max-[900px]:w-[134px]" src="/nav%20logo.png" alt="Ignisis Solutions" width={1921} height={819} priority /></Link>
      <nav className="hidden items-center gap-[clamp(20px,2.6vw,38px)] text-[14px] font-semibold text-[#303A58] min-[901px]:flex" aria-label="Main navigation">{links.map((link) => link.href === '/services' ? (
        <div
          className="group relative flex items-center gap-[3px] after:absolute after:-left-3 after:-right-3 after:top-full after:z-[49] after:h-[14px] after:content-['']"
          key={link.href}
        >
          <Link className={desktopLinkClass} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>Services</Link>
          <span className="grid h-[34px] w-[25px] place-items-center rounded-[7px] text-[#52617F] transition group-hover:rotate-180 group-hover:text-ignisis-blue group-focus-within:rotate-180 group-focus-within:text-ignisis-blue" aria-hidden="true"><ChevronDown size={15} /></span>
          <div className="invisible absolute left-1/2 top-[calc(100%+9px)] z-50 hidden max-h-[min(68vh,500px)] w-[310px] -translate-x-1/2 overflow-y-auto rounded-2xl border border-ignisis-line bg-white p-2.5 opacity-0 shadow-[0_20px_48px_rgba(7,16,57,0.16)] transition-opacity group-hover:visible group-hover:grid group-hover:opacity-100 group-focus-within:visible group-focus-within:grid group-focus-within:opacity-100" aria-label="Services">
            <div className="px-3 pt-2.5 pb-[9px] text-[10px] font-extrabold uppercase tracking-[.14em] text-[#66708B]">Explore our services</div>
            {serviceLinks.map((service) => (
              <Link className="group/link flex items-center justify-between gap-3.5 rounded-[9px] px-3 py-2.5 text-[13px] font-semibold leading-[1.35] text-[#182342] transition-colors hover:bg-[#F2F5FF] hover:text-ignisis-royal focus-visible:bg-[#F2F5FF] focus-visible:text-ignisis-royal aria-[current=page]:bg-[#F2F5FF] aria-[current=page]:text-ignisis-royal" key={service.href} href={service.href} aria-current={pathname === service.href ? 'page' : undefined}>
                {service.label}<span className="text-[#6E92F2] opacity-0 transition-opacity group-hover/link:opacity-100 group-focus-within/link:opacity-100" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      ) : <Link className={desktopLinkClass} key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>)}</nav>
      <div className="flex items-center gap-3.5">
        <Link className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-button bg-ignisis-blue px-[23px] text-sm font-semibold text-white shadow-[0_9px_22px_rgba(46,93,230,0.22)] transition hover:-translate-y-0.5 hover:bg-ignisis-royal hover:shadow-[0_13px_28px_rgba(46,93,230,0.3)] max-[900px]:hidden" href="/contact">Get Free Audit <span>↗</span></Link>
        <details className="relative hidden max-[900px]:block"><summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-xl border border-ignisis-line text-[#071039] [&::-webkit-details-marker]:hidden" aria-label="Open menu"><Menu size={20} /></summary><nav className="absolute right-0 top-[50px] grid max-h-[78vh] w-[min(300px,calc(100vw-32px))] gap-[3px] overflow-y-auto rounded-2xl border border-ignisis-line bg-white p-3 shadow-[0_18px_50px_rgba(7,16,57,0.08)]" aria-label="Mobile navigation">{links.map((link) => link.href === '/services' ? (
          <div className="mobile-services" key={link.href}>
            <div className="flex items-center justify-between rounded-[9px] text-[13px] font-semibold text-[#111A3A]">
              <Link className={`${mobileLinkClass} flex-1`} href="/services" aria-current={pathname === '/services' ? 'page' : undefined}>Services</Link>
              <button
                type="button"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-[9px] border-0 bg-transparent text-[#111A3A] transition hover:bg-[#F8FAFF] hover:text-ignisis-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ignisis-blue"
                aria-label={mobileServicesOpen ? 'Hide services list' : 'Show services list'}
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((open) => !open)}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="grid gap-0.5 pb-[7px] pl-2.5">
                {serviceLinks.map((service) => <Link className="rounded-[9px] px-3 py-[9px] text-xs text-ignisis-muted transition-colors hover:bg-[#F8FAFF] hover:text-ignisis-royal" key={service.href} href={service.href} aria-current={pathname === service.href ? 'page' : undefined}>{service.label}</Link>)}
              </div>
            )}
          </div>
        ) : <Link className={mobileLinkClass} key={link.href} href={link.href}>{link.label}</Link>)}<Link className="mt-1.5 flex min-h-[46px] items-center justify-center gap-[9px] rounded-button bg-ignisis-blue px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(46,93,230,0.2)] hover:bg-ignisis-royal" href="/contact">Get Free Audit <span aria-hidden="true">↗</span></Link></nav></details>
      </div>
    </div>
  </header>
}
