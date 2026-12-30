import Link from 'next/link'
import styles from './kontakt.module.css'

const BLOECKE = [
  {
    label: 'Stellensuche und Bewerbungen',
    text: 'Wir vermitteln selbst keine Stellen. Bitte wenden Sie sich mit Ihrer Bewerbung direkt an den Arbeitgeber oder an einen Personalvermittler.',
  },
  {
    label: 'Vertriebs- und Agenturangebote',
    text: 'Bitte nutzen Sie das Formular nur für Anfragen zur Arbeitgeberakquise. Unaufgeforderte Werbeangebote beantworten wir nicht.',
  },
]

export default function AbgrenzungSection() {
  return (
    <section
      id="abgrenzung"
      className={styles.section}
      aria-labelledby="abgrenzung-title"
    >
      <div className={styles.abgrenzungCard}>
        <div className={styles.abgrenzungHead}>
          <div
            className={`${styles.eyebrow} ${styles.abgrenzungEyebrow}`}
          >
            Für Personalvermittler
          </div>

          <h2
            id="abgrenzung-title"
            className={styles.abgrenzungTitle}
          >
            Wir vereinbaren Gespräche für die Vermittlung in Festanstellung.
          </h2>

          <p className={styles.abgrenzungText}>
            Nico vereinbart Termine mit Entscheidern, die fest einstellen und mit Ihnen
            über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchten. Ob Sie einen Vermittlungsauftrag erhalten,
            entscheidet der Arbeitgeber. Für Zeitarbeit oder Freelancer bieten wir keine Akquise an.
          </p>
        </div>

        <div className={styles.abgrenzungGrid}>
          {BLOECKE.map((block) => (
            <div key={block.label} className={styles.abgrenzungBlock}>
              <span className={styles.abgrenzungBlockLabel}>{block.label}</span>
              <p className={styles.abgrenzungBlockText}>{block.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.actionRow}>
          <Link
            href="/blog/kaltakquise-rechtliche-grundlagen"
            className={`${styles.textLink} ${styles.closeMailLink}`}
          >
            Rechtliche Grundlagen der Telefonakquise
          </Link>
          <Link href="/leistungen" className={`${styles.textLink} ${styles.closeMailLink}`}>
            Was wir übernehmen
          </Link>
        </div>
      </div>
    </section>
  )
}
