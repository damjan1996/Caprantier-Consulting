import Link from 'next/link'
import styles from './ueber-uns.module.css'

const BLOECKE = [
  {
    label: 'Ihre Spezialisierung',
    text: 'Sie legen die Berufe und Regionen fest. Ich spreche Arbeitgeber an, für deren offene Stellen Sie passende Kandidaten finden können.',
  },
  {
    label: 'Meine Aufgabe',
    text: 'Ich vereinbare für Sie Gespräche mit Entscheidern. Die Kandidatensuche und die Vorstellung der passenden Fachkräfte übernehmen Sie.',
  },
  {
    label: 'Nach dem Termin',
    text: 'Ob Sie einen Auftrag erhalten und welches Honorar Sie vereinbaren, klären Sie direkt mit dem Arbeitgeber. Einen Vermittlungsauftrag kann ich Ihnen nicht garantieren.',
  },
]

export default function GrenzeSection() {
  return (
    <section id="grenze" className={styles.section} aria-labelledby="grenze-title">
      <div className={styles.grenzeCard}>
        <div className={styles.grenzeHead}>
          <div
            className={`${styles.eyebrow} ${styles.grenzeEyebrow}`}
          >
            Für wen ich arbeite
          </div>

          <h2
            id="grenze-title"
            className={styles.grenzeTitle}
          >
            Ich unterstütze Sie bei der Vermittlung in Festanstellung.
          </h2>

          <p className={styles.grenzeText}>
            Die Vermittlung in Festanstellung kann auch nur ein Teil Ihres Geschäfts sein.
            Für diesen Bereich übernehme ich die Arbeitgeberakquise. Zeitarbeit und die
            Vermittlung von Freelancern sind ausgeschlossen.
          </p>
        </div>

        <div className={styles.grenzeGrid}>
          {BLOECKE.map((block) => (
            <div key={block.label} className={styles.grenzeBlock}>
              <span className={styles.grenzeBlockLabel}>{block.label}</span>
              <p className={styles.grenzeBlockText}>{block.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.grenzeFoot}>
          <Link href="/#passt-das" className={`${styles.textLink} ${styles.grenzeLink}`}>
            Zum Selbsttest
          </Link>
          <Link href="/leistungen" className={`${styles.textLink} ${styles.grenzeLink}`}>
            So läuft die Zusammenarbeit
          </Link>
        </div>
      </div>
    </section>
  )
}
