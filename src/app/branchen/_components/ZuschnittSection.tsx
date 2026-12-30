import Link from 'next/link'
import styles from './branchen.module.css'

const BLOECKE = [
  {
    label: 'Kaufmännische Berufe',
    text: 'Vermitteln Sie Bilanzbuchhalter, Controller oder Einkäufer? Dann suchen wir branchenübergreifend nach Unternehmen mit offenen Stellen im jeweiligen Bereich.',
  },
  {
    label: 'IT und Technik',
    text: 'Für Softwareentwickler, Konstrukteure oder Elektroniker grenzen wir die Auswahl etwa über Programmiersprachen, Konstruktionssoftware oder Anlagentypen ein.',
  },
  {
    label: 'Gesundheit und Pflege',
    text: 'Bei Pflegefachkräften können der Fachbereich und das Schichtmodell entscheidend sein. Für die OP-Pflege kommen andere Stellen infrage als für die Arbeit auf einer Station.',
  },
]

export default function ZuschnittSection() {
  return (
    <section id="zuschnitt" className={styles.section} aria-labelledby="zuschnitt-title">
      <div className={styles.zuschnittCard}>
        <div className={styles.zuschnittHead}>
          <div className={`${styles.eyebrow} ${styles.zuschnittEyebrow}`}>
            Beispiele für Fachbereiche
          </div>

          <h2 id="zuschnitt-title" className={styles.zuschnittTitle}>
            Ihre Spezialisierung bestimmt, wen wir anrufen.
          </h2>

          <p className={styles.zuschnittText}>
            Die Beispiele zeigen, wie wir die Auswahl der Arbeitgeber eingrenzen.
            Auch andere Berufe kommen infrage, wenn Sie Kandidaten direkt in
            Festanstellung vermitteln.
          </p>
        </div>

        <div className={styles.zuschnittGrid}>
          {BLOECKE.map((block) => (
            <div key={block.label} className={styles.zuschnittBlock}>
              <h3 className={styles.zuschnittBlockLabel}>{block.label}</h3>
              <p className={styles.zuschnittBlockText}>{block.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.zuschnittFoot}>
          <Link
            href="/branchen/personaldienstleister"
            className={`${styles.textLink} ${styles.zuschnittLink}`}
          >
            So gewinnen Sie Arbeitgeber
          </Link>
          <Link href="/referenzen" className={`${styles.textLink} ${styles.zuschnittLink}`}>
            Referenzen von Jungwild und Juke Talents
          </Link>
        </div>
      </div>
    </section>
  )
}
