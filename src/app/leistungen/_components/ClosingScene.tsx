'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { erstgespraechAgenda } from '@/content/leistungen'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './leistungen.module.css'

export default function ClosingScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="termin"
      className={styles.sceneClose}
      aria-labelledby="closing-title"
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
              id="closing-title"
              className={styles.closeTitle}
            >
              Welche Stellen besetzen Sie besonders gut?
            </h2>

            <p className={styles.closeText}>
              Auch wenn die Vermittlung in Festanstellung nur ein Teil Ihres Geschäfts ist,
              übernehmen wir dafür die Arbeitgeberakquise. Zeitarbeit (Arbeitnehmerüberlassung)
              und die Vermittlung von Freelancern schließen wir aus.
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

          <div className={styles.closeAgenda}>
            <span className={styles.closeAgendaHead}>Was in den {GESPRAECHSDAUER} Minuten passiert</span>
            <ol className={styles.sceneSlot}>
              {erstgespraechAgenda.map((eintrag) => (
                <li key={eintrag.when} className={styles.sceneItem}>
                  <span className={styles.closeWhen}>{eintrag.when}</span>
                  <b className={styles.closeWhat}>{eintrag.what}</b>
                  <span className={styles.closeDetail}>{eintrag.detail}</span>
                </li>
              ))}
            </ol>

            <span className={styles.closeAgendaNote}>
              Ein Beispiel aus Ihrer letzten Vermittlung reicht als Vorbereitung.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
