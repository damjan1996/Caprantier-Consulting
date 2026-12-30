import Link from 'next/link'
import styles from './stadt.module.css'

const POSTEN = [
  {
    kennzahl: 'Auftragsquote',
    label: 'Vom Termin zum Auftrag',
    text: 'Aus wie vielen Gesprächen mit Arbeitgebern entsteht ein Vermittlungsauftrag?',
  },
  {
    kennzahl: 'Besetzungsquote',
    label: 'Vom Auftrag zur Einstellung',
    text: 'Bei welchem Anteil Ihrer Aufträge stellt der Arbeitgeber einen Ihrer Kandidaten ein?',
  },
  {
    kennzahl: 'Honorar',
    label: 'Umsatz je Besetzung',
    text: 'Welches Vermittlungshonorar erzielen Sie im Schnitt für eine erfolgreiche Besetzung?',
  },
]

export default function AufwandSection() {
  return (
    <section id="aufwand" className={styles.section} aria-labelledby="aufwand-title">
      <div className={styles.aufwandCard}>
        <div className={styles.aufwandHead}>
          <div
            className={`${styles.eyebrow} ${styles.aufwandEyebrow}`}
          >
            Kosten und Umsatzpotenzial
          </div>

          <h2
            id="aufwand-title"
            className={styles.aufwandTitle}
          >
            Wann lohnt sich die Akquise für Sie?
          </h2>

          <p className={styles.aufwandText}>
            Wie viel Umsatz aus den Gesprächen entstehen kann, hängt von Ihren eigenen
            Erfahrungswerten ab. Für eine erste Schätzung brauchen Sie neben der Zahl der
            Termine drei Angaben.
          </p>
        </div>

        <div className={styles.aufwandGrid}>
          {POSTEN.map((posten) => (
            <div key={posten.label} className={styles.aufwandBlock}>
              <span className={styles.aufwandZahl}>{posten.kennzahl}</span>
              <span className={styles.aufwandBlockLabel}>{posten.label}</span>
              <p className={styles.aufwandBlockText}>{posten.text}</p>
            </div>
          ))}
        </div>

        <p className={styles.aufwandNote}>
          Berechnen Sie Ihr Umsatzpotenzial im{' '}
          <Link href="/terminrechner">Umsatzrechner</Link>. Vergleichen Sie die{' '}
          <Link href="/leistungen#preise">drei Modelle der Zusammenarbeit</Link>. Im
          Erstgespräch schätzen wir die Kosten anhand der Zielunternehmen, des
          Rechercheaufwands und der gewünschten Terminzahl.
        </p>
      </div>
    </section>
  )
}
