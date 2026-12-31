'use client'

import { ReactNode } from 'react'
import { CookieConsentProvider } from '@/components/consent/CookieConsentProvider'
import { ServiceWorkerProvider } from './ServiceWorkerProvider'
import { CalendlyProvider } from '@/components/calendly/CalendlyProvider'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CookieConsentProvider>
      <ServiceWorkerProvider />
      <CalendlyProvider>
        {children}
      </CalendlyProvider>
    </CookieConsentProvider>
  )
}
