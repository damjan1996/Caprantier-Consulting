'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackPageView, trackScrollDepth, trackTimeOnPage } from '@/lib/analytics'
import { useWebVitals } from './useWebVitals'

/**
 * Hook for automatic page view and engagement tracking
 */
function usePageTracking() {
  const pathname = usePathname()
  const previous = useRef(pathname)
  // Bewusst ohne Startwert: Date.now() im Render wäre nicht idempotent. Der
  // Effekt unten setzt den Zeitpunkt beim ersten Lauf und bei jedem
  // Seitenwechsel.
  const startTime = useRef<number>(0)

  // Der erste Aufruf kommt aus TrackingScripts, auch bei gespeicherter Zustimmung.
  useEffect(() => {
    if (previous.current !== pathname) trackPageView(pathname)
    previous.current = pathname
    startTime.current = Date.now()
  }, [pathname])

  // Track time on page when leaving
  useEffect(() => {
    const handleBeforeUnload = () => {
      const timeSpent = Math.round((Date.now() - startTime.current) / 1000)
      trackTimeOnPage(timeSpent)
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])
}

/**
 * Hook for scroll depth tracking
 */
function useScrollTracking() {
  const pathname = usePathname()

  useEffect(() => {
    const tracked = new Set<number>()
    const thresholds = [25, 50, 75, 90, 100]

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const percentage = Math.round((scrolled / scrollHeight) * 100)

      thresholds.forEach((threshold) => {
        if (percentage >= threshold && !tracked.has(threshold)) {
          tracked.add(threshold)
          trackScrollDepth(threshold)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])
}

/**
 * Combined analytics hook
 * Includes page tracking, scroll tracking, and Web Vitals monitoring
 */
export function useAnalytics() {
  usePageTracking()
  useScrollTracking()
  useWebVitals()
}
