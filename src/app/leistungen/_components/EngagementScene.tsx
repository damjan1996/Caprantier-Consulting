'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Link from 'next/link'
import { formatPreis, istPreisSichtbar, priceModels } from '@/content/pricing'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './leistungen.module.css'

export default function EngagementScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="preise"
      className={styles.sceneEngagement}
      aria-labelledby="engagement-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Zusammenarbeit
            </div>

            <h2
              id="engagement-title"
              className={styles.h2}
            >
              Welches Modell passt zu Ihrer Vermittlung?
            </h2>

            <p className={styles.lead}>
              Wie viele Arbeitgeber suchen die Fachkräfte, die Sie vermitteln? Wie viele
              Gespräche kann Ihr Team pro Woche führen? Davon hängt ab, ob wir mit einem
              Pilotprojekt starten, laufend Arbeitgeber ansprechen oder je Termin abrechnen.
            </p>

            <p className={styles.priceNote}>
              Im Erstgespräch nennen wir Ihnen einen Kostenrahmen. Unser Beitrag zu den{' '}
              <Link href="/blog/vertrieb-auslagern-kosten-vorteile">Kosten von Vertriebsoutsourcing</Link>{' '}
              vergleicht die Kosten einer Agentur mit denen einer eigenen Vertriebsstelle.
              Mit dem <Link href="/terminrechner">Umsatzrechner</Link> schätzen Sie das
              Umsatzpotenzial aus Terminen, Auftragsquote, Besetzungsquote und Vermittlungshonorar.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Modell im Gespräch klären</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {priceModels.map((modell) => (
                <li key={modell.key} className={styles.sceneItem}>
                  <article className={styles.modCard}>
                    <div className={styles.modTop}>
                      <h3 className={styles.modName}>{modell.name}</h3>
                      {modell.hervorgehoben && (
                        <span className={styles.modBadge}>Am häufigsten</span>
                      )}
                      <span className={styles.modUnit}>
                        {istPreisSichtbar(modell)
                          ? `${formatPreis(modell.preis as number)} ${modell.einheit}`
                          : modell.einheit}
                      </span>
                    </div>

                    <p className={styles.modFit}>{modell.eignung}</p>

                    <ul className={styles.modList}>
                      {modell.leistungen.map((leistung) => (
                        <li key={leistung}>
                          <span className={styles.modTick} aria-hidden="true">
                            ✓
                          </span>
                          <span>{leistung}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={styles.modLimit}>
                      <span className={styles.modLimitLabel}>Was Sie beachten sollten</span>
                      <p className={styles.modLimitText}>{modell.grenze}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
