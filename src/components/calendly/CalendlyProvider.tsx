'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { trackEvent } from '@/lib/analytics'
import dynamic from 'next/dynamic'
import CalendlyConsentCard from './CalendlyConsentCard'

/**
 * Calendly wird in zwei Schritten geladen.
 *
 * Ein Klick auf einen Buchungs-Button öffnet zunächst nur eine Zwischenkarte,
 * die den Drittlandtransfer erklärt. Erst der zweite Klick lädt das Paket
 * react-calendly nach und öffnet das Buchungsfenster. Ohne diesen Zwischenschritt
 * ginge die IP-Adresse des Besuchers ungefragt an einen Anbieter in den USA.
 */

// Das Paket wird bewusst erst nach der Zustimmung geholt: Ein statischer Import
// würde react-calendly in jedes Seiten-Bundle ziehen, obwohl die meisten
// Besucher nie buchen.
const CalendlyBookingModal = dynamic(() => import('./CalendlyBookingModal'), {
  ssr: false,
})

type Stage = 'closed' | 'notice' | 'booking'

interface CalendlyContextType {
  openCalendly: () => void
  closeCalendly: () => void
  onHover: () => void
  isOpen: boolean
}

const CalendlyContext = createContext<CalendlyContextType | null>(null)

export function CalendlyProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<Stage>('closed')

  const openCalendly = useCallback(() => {
    trackEvent('booking_start', 'contact', 'calendly')
    setStage('notice')
  }, [])
  const closeCalendly = useCallback(() => setStage('closed'), [])
  const acceptCalendly = useCallback(() => {
    trackEvent('booking_calendar_open', 'contact', 'calendly')
    setStage('booking')
  }, [])

  // Bewusst ein No-op: Vorladen von Calendly beim Hover würde die IP-Adresse
  // des Besuchers ohne Einwilligung in die USA übertragen.
  const onHover = useCallback(() => {}, [])

  return (
    <CalendlyContext.Provider
      value={{ openCalendly, closeCalendly, onHover, isOpen: stage !== 'closed' }}
    >
      {children}

      {stage === 'notice' && (
        <CalendlyConsentCard onAccept={acceptCalendly} onDismiss={closeCalendly} />
      )}

      {stage === 'booking' && <CalendlyBookingModal onClose={closeCalendly} />}
    </CalendlyContext.Provider>
  )
}

export function useCalendly() {
  const context = useContext(CalendlyContext)
  if (!context) {
    throw new Error('useCalendly must be used within CalendlyProvider')
  }
  return context
}
