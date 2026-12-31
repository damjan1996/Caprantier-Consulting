'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { useCookieConsentContext } from './CookieConsentProvider'
import s from './cookie.module.css'

export default function CookieBanner() {
  const { showBanner, consent, acceptAll, acceptNecessary, updateConsent } = useCookieConsentContext()
  const modal = useRef<HTMLDialogElement>(null)
  const banner = useRef<HTMLElement>(null)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  useEffect(() => {
    const element = banner.current
    if (!element) return

    // Beim Tabben auch nach Textumbruch oder Drehung Platz für das Banner lassen.
    const root = document.documentElement
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--cookie-height', element.offsetHeight + 'px')
    })
    observer.observe(element, { box: 'border-box' })
    return () => {
      observer.disconnect()
      root.style.removeProperty('--cookie-height')
    }
  }, [showBanner])

  if (showBanner === false) return null

  function settings() {
    setAnalytics(!!consent?.analytics)
    setMarketing(!!consent?.marketing)
    modal.current?.showModal()
  }

  return (
    <aside ref={banner} aria-label="Cookie-Einstellungen" className={s.banner} data-consent-pending={showBanner === null ? '' : undefined}>
      <div className={s.row}>
        <p>
          Cookies für Analyse und Marketing nur mit Ihrer Zustimmung.{' '}
          <span className={s.legal}><Link prefetch={false} href="/datenschutz">Datenschutz</Link> · <Link prefetch={false} href="/impressum">Impressum</Link></span>
        </p>
        <div className={s.choices}>
          <button type="button" className={s.settings} onClick={settings}>Einstellungen</button>
          <button type="button" onClick={acceptNecessary}>Alle ablehnen</button>
          <button type="button" onClick={acceptAll}>Alle akzeptieren</button>
        </div>
      </div>
      <dialog ref={modal} aria-labelledby="cookie-title" className={s.dialog}>
        <h2 id="cookie-title">Cookie-Einstellungen</h2>
        <button type="button" onClick={() => modal.current?.close()} aria-label="Schließen" className={s.close}><X size={20} /></button>
        <p>Wir speichern Ihre Auswahl für diese Website. Sie können sie in der Fußzeile jederzeit ändern.</p>
        <label><input type="checkbox" checked disabled /> Notwendige Einstellungen</label>
        <label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Analyse mit Google Analytics</label>
        <label><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /> Marketing mit Brevo</label>
        <p>Für die Terminbuchung mit Calendly und für YouTube-Videos fragen wir gesondert nach Ihrer Einwilligung. <Link href="/datenschutz" onClick={() => modal.current?.close()}>Mehr zum Datenschutz</Link></p>
        <div className={s.choices}>
          <button type="button" onClick={acceptNecessary}>Alle ablehnen</button>
          <button type="button" onClick={() => updateConsent({ analytics, marketing })}>Auswahl speichern</button>
        </div>
      </dialog>
    </aside>
  )
}
