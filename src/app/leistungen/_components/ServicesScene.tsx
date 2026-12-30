'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Link from 'next/link'
import { CalendarCheck, ClipboardCheck, Phone, Target } from 'lucide-react'
import { referenzen } from '@/content/case-studies'
import { services } from '@/content/leistungen'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './leistungen.module.css'

/** Ein Sinnbild je Leistung, in der Reihenfolge der Kette. */
const MARKEN = [Target, Phone, ClipboardCheck, CalendarCheck]

export default function ServicesScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="leistungen"
      className={styles.sceneServices}
      aria-labelledby="services-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Was wir übernehmen
            </div>

            <h2
              id="services-title"
              className={styles.h2}
            >
              Von der offenen Stelle zum Gespräch mit dem Arbeitgeber.
            </h2>

            <p className={styles.lead}>
              Wir fragen, bei welchen Schritten der Arbeitgeber Unterstützung braucht.
              Soll Ihr Team die Suche, die Vorauswahl und die Gespräche bis zur Einstellung begleiten?
              Den Umfang des Auftrags und Ihr Honorar besprechen Sie selbst mit dem Entscheider.
            </p>

            <p className={styles.priceNote}>
              Wir garantieren weder einen Auftrag noch eine Besetzung. Zu unseren{' '}
              <Link href="/referenzen">Referenzen</Link> zählen {referenzen.jungwild.name} und{' '}
              {referenzen.jukeTalents.name}.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Zielunternehmen besprechen</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {services.map((service, index) => {
                const Marke = MARKEN[index]
                return (
                  <li data-scroll-step="" key={service.title} className={styles.sceneItem}>
                    <article className={styles.svcCard}>
                      <div className={styles.svcTop}>
                        <span className={styles.svcMark} aria-hidden="true">
                          <Marke />
                        </span>
                        <h3 className={styles.h3}>{service.title}</h3>
                        <span className={styles.svcStep}>{service.step}</span>
                      </div>

                      <p className={styles.svcText}>{service.description}</p>

                      <ul className={styles.svcList}>
                        {service.features.map((feature) => (
                          <li key={feature}>
                            <span className={styles.svcBullet} aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
