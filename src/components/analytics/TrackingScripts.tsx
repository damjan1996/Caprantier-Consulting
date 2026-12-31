'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'
import { useCookieConsentContext } from '@/components/consent/CookieConsentProvider'

// Erst bei Einwilligung wird der Skriptlader gebraucht. Die Aktualisierung
// der Einwilligung bleibt auch bei einem späteren Widerruf aktiv.
const Script = dynamic(() => import('next/script'), { ssr: false })

// Environment variables for tracking IDs
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const BREVO_CLIENT_KEY = process.env.NEXT_PUBLIC_BREVO_CLIENT_KEY

export default function TrackingScripts() {
  const { consent } = useCookieConsentContext()
  const initialized = useRef(false)

  // Die Marketing-Auswahl betrifft ausschließlich Brevo. Die Konfiguration
  // für den ersten Seitenaufruf folgt erst nach dem Analyse-Opt-in.
  useEffect(() => {
    const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag
    if (!gtag || !GA_MEASUREMENT_ID) return

    gtag('consent', 'update', {
      'analytics_storage': consent?.analytics ? 'granted' : 'denied',
      'ad_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied',
    })
    if (consent?.analytics && !initialized.current) {
      initialized.current = true
      gtag('js', new Date())
      gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true, send_page_view: true })
    }
  }, [consent?.analytics])

  return (
    <>
      {/* Google Analytics - gtag.js wird erst nach Analyse-Einwilligung geladen.
          Vorher geht kein Request an googletagmanager.com raus (§ 25 Abs. 1 TDDDG). */}
      {consent?.analytics && GA_MEASUREMENT_ID && (
        <Script
          id="ga-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
      )}

      {/* Brevo (Sendinblue) - nur bei Marketing-Einwilligung */}
      {consent?.marketing && BREVO_CLIENT_KEY && (
        <Script
          id="brevo-tracking"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                window.sib = {
                  equeue: [],
                  client_key: "${BREVO_CLIENT_KEY}"
                };
                window.sib.email_id = function() {
                  return arguments[0] ? window.sib.equeue.push(arguments[0]) : false;
                };
                var script = document.createElement("script");
                script.async = true;
                script.src = "https://sibautomation.com/sa.js?key=" + window.sib.client_key;
                document.body.appendChild(script);
              })();
            `,
          }}
        />
      )}
    </>
  )
}
