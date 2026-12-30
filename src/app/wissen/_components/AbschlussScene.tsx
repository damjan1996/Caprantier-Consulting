'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './wissen.module.css'

const GESPRAECH = [
  { when: 'Region', what: 'Wo suchen Sie Kunden?', detail: 'Einzugsgebiet, Arbeitsorte und Erreichbarkeit Ihrer Kandidaten.' },
  { when: 'Profile', what: 'Wen vermitteln Sie?', detail: 'Die Berufe und Qualifikationen, für die Sie passende Kandidaten kennen.' },
  { when: 'Termin', what: 'Wann lohnt sich ein Gespräch?', detail: 'Welche offene Stelle und welcher Ansprechpartner für Sie infrage kommen.' },
]

export default function AbschlussScene() {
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
              Welche Arbeitgeber möchten Sie erreichen?
            </h2>

            <p className={styles.closeText}>
              Nico bespricht mit Ihnen, welche Unternehmen zu Ihren Kandidaten passen und wie er die Entscheider in Ihrem Namen anspricht.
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
            <span className={styles.closePlanHead}>Ihr Erstgespräch mit Nico</span>
            <ol className={styles.sceneSlot}>
              {GESPRAECH.map((punkt) => (
                <li key={punkt.when} className={styles.sceneItem}>
                  <span className={styles.closeWhen}>{punkt.when}</span>
                  <b className={styles.closeWhat}>{punkt.what}</b>
                  <span className={styles.closeDetail}>{punkt.detail}</span>
                </li>
              ))}
            </ol>

            <span className={styles.closePlanNote}>
              Ein konkretes Berufsprofil genügt zur Vorbereitung.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
