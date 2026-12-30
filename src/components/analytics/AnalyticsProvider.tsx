'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'
import { useAnalytics } from './useAnalytics'

export function AnalyticsProvider() {
  useAnalytics()
  useEffect(() => {
    // Nur Kontaktweg und Position, niemals Adressen oder Formulardaten.
    const handleClick = (event: MouseEvent) => {
      const link = event.target instanceof Element
        ? event.target.closest('a[href^="tel:"], a[href^="mailto:"]')
        : null
      if (!link) return
      const area = link.closest('header,main,footer')?.tagName.toLowerCase() ?? 'dialog'
      trackEvent(link.getAttribute('href')?.startsWith('tel:') ? 'phone_click' : 'email_click', 'contact', area)
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])
  return null
}
