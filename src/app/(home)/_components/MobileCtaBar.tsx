'use client'

import { useEffect, useState } from 'react'
import BookingButton from '@/components/calendly/BookingButton'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import s from './home.module.css'

export default function MobileCtaBar() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    // Fallback für Browser ohne View-Timeline und für reduzierte Bewegung.
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const hero = document.getElementById('einstieg')
    const closing = document.getElementById('termin')
    if (!hero || !closing) return
    const update = () => setVisible(hero.getBoundingClientRect().bottom < 0 && closing.getBoundingClientRect().top > window.innerHeight)
    const observer = new IntersectionObserver(update)
    const configure = () => {
      observer.disconnect()
      if (CSS.supports('animation-timeline: view()') && !motion.matches) {
        setVisible(false)
        return
      }
      update()
      observer.observe(hero)
      observer.observe(closing)
    }
    configure()
    motion.addEventListener('change', configure)
    return () => {
      motion.removeEventListener('change', configure)
      observer.disconnect()
    }
  }, [])
  return (
    <div role="group" aria-label="Schnellbuchung" className={s.mobileBar} data-visible={visible}>
      <span>{GESPRAECHSDAUER} Min. kostenlos</span>
      <BookingButton />
    </div>
  )
}
