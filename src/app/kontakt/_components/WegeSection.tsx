'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './kontakt.module.css'

/**
 * „Die drei Wege“ — drei Karten nebeneinander, im Fluss.
 *
 * **Keine Bühne, und zwar aus der Regel heraus.** Drei gleichrangige Einträge
 * mit einer Ordnung wären der Anlass für eine — aber § 5.2 nennt den
 * Gegenfall ausdrücklich: „die Einträge gehören zum Vergleich nebeneinander".
 * Drei Kontaktwege liest man nicht nacheinander, man wählt einen aus. Dafür
 * müssen alle drei gleichzeitig im Bild stehen.
 *
 * Die Antwortzeit steht als Auszeichnung oben in jeder Karte. Sie ist die
 * Angabe, nach der ausgewählt wird — und die einzige Stelle der Seite, an der
 * eine Zusage farbig ausgezeichnet ist (§ 2.1).
 *
 * Die Vorgängerfassung hatte an dieser Stelle drei Symbolkarten mit
 * „E-Mail“, „Standort“, „Erreichbarkeit“ und einen vierten Kasten „Schnelle
 * Antwort garantiert“. Das Wort „garantiert“ steht auf der Liste der Dinge,
 * die nie geschrieben werden (Textleitfaden § 10) — eine Zusage, die niemand
 * halten kann. Geblieben ist die Angabe selbst: in der Regel ein Werktag.
 */
export default function WegeSection() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section id="wege" className={styles.section} aria-labelledby="wege-title">
      <div className={styles.wegeHead}>
        <div className={styles.eyebrow}>
          Kontaktmöglichkeiten
        </div>

        <h2
          id="wege-title"
          className={styles.h2}
        >
          So erreichen Sie uns.
        </h2>

        <p className={styles.lead}>
          Sie bieten neben der Festvermittlung auch Zeitarbeit an? Das passt, wenn Sie für
          die Vermittlung in Festanstellung neue Arbeitgeber gewinnen möchten.
        </p>
      </div>

      <div className={styles.wegeGrid}>
        <article className={styles.wegCard}>
          <span className={styles.wegZeit}>Sofort buchbar</span>
          <h3 className={styles.wegTitel}>Erstgespräch, {GESPRAECHSDAUER} Minuten</h3>
          <p className={styles.wegText}>
            Wählen Sie einen freien Termin mit Nico. Er führt das Erstgespräch und ruft später
            selbst in Ihrem Namen bei den Arbeitgebern an.
          </p>
          <div className={styles.wegAktion}>
            {/* Dunkel statt blau: Der blaue Hauptaufruf steht im Einstieg
                darüber, und zwei blaue Knöpfe in einem Bild heben einander
                auf (Designleitfaden § 2.1). */}
            <button
              type="button"
              className={`${styles.btnDark} ${styles.btnSmall}`}
              onClick={openCalendly}
              onMouseEnter={onHover}
            >
              <span>Termin wählen</span>
              <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
            </button>
          </div>
        </article>

        <article className={styles.wegCard}>
          <span className={styles.wegZeit}>Antwort in der Regel in einem Werktag</span>
          <h3 className={styles.wegTitel}>Nachricht über das Formular</h3>
          <p className={styles.wegText}>
            Schreiben Sie uns, auf welche Berufe und Regionen Sie sich spezialisiert haben.
            Für einen Rückruf können Sie Ihre Telefonnummer angeben.
          </p>
          <div className={styles.wegAktion}>
            <a href="#formular" className={styles.textLink}>
              Zum Formular <span aria-hidden="true">↓</span>
            </a>
          </div>
        </article>

        <article className={styles.wegCard}>
          <span className={styles.wegZeit}>Montag bis Freitag, 9–18 Uhr</span>
          <h3 className={styles.wegTitel}>Telefon und E-Mail</h3>
          <p className={styles.wegText}>
            Für kurze Fragen zur Zusammenarbeit erreichen Sie uns während der Geschäftszeiten
            telefonisch. Eine E-Mail können Sie uns jederzeit schicken.
          </p>
          <div className={styles.wegDaten}>
            <a href={`mailto:${businessInfo.emailGeneral}`}>{businessInfo.emailGeneral}</a>
            <a href={`tel:${businessInfo.phoneInternational}`}>{businessInfo.phoneFormatted}</a>
            <span className={styles.wegDatenNote}>
              {businessInfo.address.street}, {businessInfo.address.postalCode}{' '}
              {businessInfo.address.city}
            </span>
          </div>
        </article>
      </div>
    </section>
  )
}
