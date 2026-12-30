'use client'

import { useState, useEffect, useCallback } from 'react'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from './storage'

export type CookieConsent = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

const defaultConsent: CookieConsent = {
  necessary: true, // Always required
  analytics: false,
  marketing: false,
}

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsent | null>(null)
  const [showBanner, setShowBanner] = useState<boolean | null>(null)

  // Bis zur ersten Prüfung gilt die vor dem ersten Seitenaufbau bestimmte Sichtbarkeit.
  useEffect(() => {
    function readConsent() {
      try {
        const parsed = JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || 'null')
        if (parsed?.version === COOKIE_CONSENT_VERSION && parsed.consent?.necessary === true) {
          setConsent({ necessary: true, analytics: parsed.consent.analytics === true, marketing: parsed.consent.marketing === true })
          setShowBanner(false)
          return
        }
      } catch {
        // Blockierter oder unlesbarer Speicher ist keine Zustimmung.
      }
      setConsent(null)
      setShowBanner(true)
    }
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === COOKIE_CONSENT_KEY) readConsent()
    }
    readConsent()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const saveConsent = useCallback((newConsent: CookieConsent) => {
    const data = {
      version: COOKIE_CONSENT_VERSION,
      consent: newConsent,
      timestamp: new Date().toISOString(),
    }
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(data))
    } catch {
      // Ohne Speicher gilt die Wahl nur bis zum nächsten Seitenaufruf.
    }
    setConsent(newConsent)
    setShowBanner(false)
  }, [])

  const acceptAll = useCallback(() => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
    })
  }, [saveConsent])

  const acceptNecessary = useCallback(() => {
    saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
    })
  }, [saveConsent])

  const updateConsent = useCallback((newConsent: Partial<CookieConsent>) => {
    saveConsent({
      ...defaultConsent,
      ...consent,
      ...newConsent,
      necessary: true, // Always keep necessary
    })
  }, [consent, saveConsent])

  const resetConsent = useCallback(() => {
    try { localStorage.removeItem(COOKIE_CONSENT_KEY) } catch { /* Speicher blockiert */ }
    setConsent(null)
    setShowBanner(true)
  }, [])

  return {
    consent,
    showBanner,
    acceptAll,
    acceptNecessary,
    updateConsent,
    resetConsent,
    setShowBanner,
  }
}
