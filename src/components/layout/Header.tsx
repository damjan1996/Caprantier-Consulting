'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import { businessInfo } from '@/content/local-seo'
import s from './header.module.css'

type Item = { name: string; href: string; children?: Item[] }
const navigation: Item[] = [
  {
    name: 'Leistungen', href: '/leistungen',
    children: [
      { name: 'Arbeitgeber gewinnen', href: '/leistungen' },
      { name: 'Arbeitgebertermine', href: '/terminvereinbarung' },
      { name: 'Kaltakquise nach Stadt', href: '/kaltakquise' },
      { name: 'Referenzen', href: '/referenzen' },
    ],
  },
  { name: 'Fachbereiche', href: '/branchen' },
  { name: 'Über uns', href: '/ueber-uns' },
  {
    name: 'Wissen', href: '/wissen',
    children: [
      { name: 'Wissensbereich', href: '/wissen' },
      { name: 'Umsatzrechner', href: '/terminrechner' },
      { name: 'Videos', href: '/wissen/videos' },
      { name: 'Blog', href: '/blog' },
      { name: 'Glossar', href: '/glossar' },
    ],
  },
  { name: 'Kontakt', href: '/kontakt' },
]

export default function Header({ logo }: { logo: string }) {
  const pathname = usePathname()
  const { openCalendly } = useCalendly()
  const [solid, setSolid] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [menu, setMenu] = useState('')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  function close() {
    setMenu('')
    setMobile(false)
  }

  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 10)
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close()
    }
    const desktop = window.matchMedia('(min-width: 1200px)')
    desktop.addEventListener('change', close)
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])

  const book = () => {
    if (mobile) toggle.current?.focus()
    close()
    openCalendly()
  }

  return (
    <header
      ref={header}
      className={s.header}
      data-solid={solid || mobile || pathname !== '/'}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return
        if (menu) {
          header.current?.querySelector<HTMLButtonElement>('button[aria-controls="nav-' + menu + '"]')?.focus()
          setMenu('')
        } else if (mobile) {
          toggle.current?.focus()
          close()
        }
      }}
    >
      <nav className={s.bar} aria-label="Hauptnavigation">
        <Link href="/" className={s.brand} aria-label={businessInfo.name + ' – Startseite'} onClick={close}>
          <Image src={logo} alt="" width={36} height={36} decoding="sync" unoptimized />
          <span>Carpantier<span>.</span></span>
        </Link>
        <a className={s.tel} href={'tel:' + businessInfo.phoneInternational} aria-label={'Anrufen ' + businessInfo.phone} onClick={close}>
          <Phone aria-hidden size={17} strokeWidth={2} /><span>{businessInfo.phone}</span>
        </a>
        <button type="button" ref={toggle} className={s.toggle} aria-controls="navigation" aria-expanded={mobile}
          aria-label={mobile ? 'Menü schließen' : 'Menü öffnen'} onClick={() => {setMobile(!mobile); setMenu('')}}>
          <span className={s.menuIcon} aria-hidden="true" />
        </button>
        <ul className={s.links} id="navigation" data-visible={mobile}>
          <li className={s.mobileOnly}>
            <button type="button" className={s.book} onClick={book}>
              Erstgespräch buchen <span aria-hidden="true"><ArrowUpRight size={17} strokeWidth={1.8} /></span>
            </button>
          </li>
          {navigation.map(({ name, href, children }) => (
            <li key={href} onBlur={(e) => {
              if (menu === name && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu('')
            }}>
              {children ? (
                <>
                  <button type="button" aria-expanded={menu === name} aria-controls={'nav-' + name}
                    data-active={children.some(item => pathname === item.href || pathname.startsWith(item.href + '/'))}
                    onClick={() => setMenu(menu === name ? '' : name)}>
                    {name} <ChevronDown size={15} aria-hidden />
                  </button>
                  <ul hidden={menu !== name} id={'nav-' + name} className={s.dropdown}>
                    {children.map(item => (
                      <li key={item.href}>
                        <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={close}>{item.name}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={close}>{name}</Link>
              )}
            </li>
          ))}
          <li className={s.mobileOnly}>
            <a href={'tel:' + businessInfo.phoneInternational} onClick={close}><Phone size={17} />{businessInfo.phone}</a>
          </li>
        </ul>
        <button type="button" className={s.book} onClick={book}>
          Erstgespräch buchen <span aria-hidden="true"><ArrowUpRight size={17} strokeWidth={1.8} /></span>
        </button>
      </nav>
    </header>
  )
}
