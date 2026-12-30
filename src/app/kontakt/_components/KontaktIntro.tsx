'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './kontakt.module.css'

/**
 * Einstieg der Kontaktseite.
 *
 * Kein Schaubild — hier gilt § 7 rückwärts, wie auf den Familien-Einstiegen:
 * Es gibt nichts vorzuführen, was die Seite behauptet, und die drei Wege
 * stehen unmittelbar darunter. Ein Bild dazwischen würde sie nur nach unten
 * schieben.
 *
 * Der blaue Knopf steht hier und **nicht** ein zweites Mal in der
 * Wege-Karte. Wer auf dieser Seite ankommt, will Kontakt aufnehmen; der
 * schnellste Weg gehört deshalb nach oben. Die Karte darunter wiederholt ihn
 * in dunkel, damit im selben Bild nicht zwei blaue Knöpfe stehen
 * (Designleitfaden § 2.1).
 */
export default function KontaktIntro() {
  const { openCalendly, onHover } = useCalendly()
  const [firstName, ...surname] = businessInfo.owner.name.split(' ')

  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Kontakt' }]} />

      <div className={styles.sectionHead}>
        <div className={styles.sectionHeadCopy}>
          <div className={styles.eyebrow}>
            Kontakt
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Ihr Erstgespräch mit <span>{firstName}</span> {surname.join(' ')}.
          </h1>
        </div>

        <p className={styles.lead}>
          Welche Fachkräfte vermitteln Sie in Festanstellung? Im kostenlosen Erstgespräch klären
          Sie mit Nico, welche Arbeitgeber er für Sie anrufen würde und was die Akquise kostet.
        </p>
      </div>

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
        <a href="#formular" className={styles.textLink}>Nachricht schreiben ↓</a>
        <a href={'tel:' + businessInfo.phoneInternational} className={styles.textLink}>{businessInfo.phone}</a>
      </div>

      <div className={styles.introMeta}>
        <span>Antwort in der Regel innerhalb eines Werktags</span>
        <span className={styles.dot} aria-hidden="true" />
        <span>Montag bis Freitag, 9 bis 18 Uhr</span>
        <span className={styles.dot} aria-hidden="true" />
        <span>{businessInfo.address.city}, bundesweit</span>
      </div>
    </section>
  )
}
