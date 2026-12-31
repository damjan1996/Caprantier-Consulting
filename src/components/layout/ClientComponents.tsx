'use client'

import dynamic from 'next/dynamic'
import { useCookieConsentContext } from '@/components/consent/CookieConsentProvider'

/**
 * Was erst im Browser laufen darf.
 *
 * Bis zum 30.08.2026 stand hier zusätzlich das Chat-Fenster. Der KI-Chat ist
 * entfallen — damit entfallen zugleich die Transparenzpflicht nach
 * Art. 50 Abs. 1 KI-VO, die Übermittlung von Chatnachrichten an einen
 * Auftragsverarbeiter in den USA und die Speicherung von Gesprächsverläufen
 * samt Löschfristen.
 */

// Dynamic imports müssen in Client Components sein für ssr: false
const TrackingScripts = dynamic(
  () => import('@/components/analytics/TrackingScripts'),
  { ssr: false }
)

const AnalyticsProvider = dynamic(
  () => import('@/components/analytics/AnalyticsProvider').then(module => module.AnalyticsProvider),
  { ssr: false }
)

export function ClientSideComponents() {
  const { consent } = useCookieConsentContext()
  return (
    <>
      <TrackingScripts />
      {consent?.analytics && <AnalyticsProvider />}
    </>
  )
}
