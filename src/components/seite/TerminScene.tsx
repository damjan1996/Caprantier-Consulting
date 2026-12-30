'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { ReactNode } from 'react'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './TerminScene.module.css'

/** Ein Eintrag der Liste rechts auf der dunklen Karte. */
export type TerminPunkt = {
  when: string
  what: string
  detail: string
}

/**
 * Der Inhalt, den jede Seite selbst mitbringt. Er liegt je Seite in
 * `_components/termin.tsx` — dort steht auch, warum gerade diese Liste.
 */
export type TerminInhalt = {
  title: ReactNode
  text: ReactNode
  /** Überschrift der Liste rechts. */
  planHead: string
  items: readonly TerminPunkt[]
  /** Kleingedrucktes unter der Liste. */
  planNote: string
}

export default function TerminScene({ title, text, planHead, items, planNote }: TerminInhalt) {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="termin"
      className={styles.sceneTermin}
      aria-labelledby="termin-title"
    >
      <div className={styles.sceneStage}>
        <div
          className={`${styles.sceneGrid} ${styles.closeCard}`}
        >
          <div className={styles.sceneCopy}>
            <div
              className={`${styles.eyebrow} ${styles.closeEyebrow}`}
            >
              Der nächste Schritt
            </div>

            <h2
              id="termin-title"
              className={styles.closeTitle}
            >
              {title}
            </h2>

            <p className={styles.closeText}>
              {text}
            </p>

            <div className={styles.actionRow}>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Erstgespräch buchen</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
              <a
                href={`mailto:${businessInfo.emailGeneral}`}
                className={`${styles.textLink} ${styles.closeMailLink}`}
              >
                Anfrage per E-Mail senden
              </a>
            </div>

            <div className={styles.closeMeta}>
              <span>Unverbindlich &amp; kostenlos</span>
              <span className={styles.dot} aria-hidden="true" />
              <span>Direkt mit dem Gründer</span>
              <span className={styles.dot} aria-hidden="true" />
              <span>Maximal 5 Kunden gleichzeitig</span>
            </div>
          </div>

          <div className={styles.closePlan}>
            <span className={styles.closePlanHead}>{planHead}</span>
            <ol className={styles.sceneSlot}>
              {items.map((punkt) => (
                <li key={punkt.when} className={styles.sceneItem}>
                  <span className={styles.closeWhen}>{punkt.when}</span>
                  <b className={styles.closeWhat}>{punkt.what}</b>
                  <span className={styles.closeDetail}>{punkt.detail}</span>
                </li>
              ))}
            </ol>

            <span className={styles.closePlanNote}>{planNote}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
