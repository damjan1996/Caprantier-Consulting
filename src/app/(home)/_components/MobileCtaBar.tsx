'use client'

import { useEffect, useState } from 'react'
import { useCookieConsentContext } from '@/components/consent/CookieConsentProvider'
import BookingButton from '@/components/calendly/BookingButton'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import s from './home.module.css'

export default function MobileCtaBar() {
  const { showBanner } = useCookieConsentContext()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('einstieg')
    const closing = document.getElementById('termin')
    if (!hero || !closing) return
    const update = () => setVisible(hero.getBoundingClientRect().bottom <= 0 && closing.getBoundingClientRect().top > window.innerHeight)
    const observer = new IntersectionObserver(update)
    observer.observe(hero)
    observer.observe(closing)
    return () => observer.disconnect()
  }, [])
  if (showBanner !== false || !visible) return null
  return <div role="group" aria-label="Schnellbuchung" className={s.mobileBar}><span>{GESPRAECHSDAUER} Min. kostenlos</span><BookingButton /></div>
}
