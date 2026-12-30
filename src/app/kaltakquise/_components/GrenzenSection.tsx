import Link from 'next/link'
import styles from './uebersicht.module.css'

/**
 * „Wo wir aufhören“ — im Fluss, auf dunkler Karte.
 *
 * Jede Seite dieser Familie braucht eine Abgrenzung (Baukasten § 2.3). Auf den
 * Stadtseiten ist das der Rechtsrahmen nach § 7 Abs. 2 Nr. 1 UWG; hier auf der
 * Übersicht wäre eine sechzehnte Fassung desselben Textes Füllmaterial.
 *
 * Deshalb steht hier die **Praxisseite** derselben Sache: drei Dinge, die wir
 * nicht tun. Jede der drei trägt ihre Rechtsgrundlage in einem Halbsatz mit —
 * nie ohne Paragraphen, nie verkürzt auf „Kaltakquise ist im B2B erlaubt“
 * (Textleitfaden § 7.1). Die ausführliche Fassung steht im Beitrag, die
 * ortsbezogene auf der jeweiligen Stadtseite.
 *
 * Keine Bühne: Die drei gehören zum Vergleich nebeneinander
 * (Designleitfaden § 5.2).
 */
const GRENZEN = [
  {
    label: 'Privatpersonen',
    text: 'Wir rufen ausschließlich Unternehmen an. Gegenüber Verbrauchern verlangt § 7 Abs. 2 Nr. 1 UWG eine vorherige ausdrückliche Einwilligung – die haben wir nicht.',
  },
  {
    label: 'Gekaufte Adressen',
    text: 'Keine Liste ohne erkennbaren Anlass. Die Beweislast für die mutmaßliche Einwilligung liegt beim werbenden Unternehmen, nicht beim Adresshändler.',
  },
  {
    label: 'Vorgetäuschte Vorwahl',
    text: 'Wir rufen mit korrekt übermittelter Rufnummer an. Eine manipulierte Rufnummer ist ein eigenständiger Verstoß, den die Bundesnetzagentur verfolgt.',
  },
]

export default function GrenzenSection() {
  return (
    <section id="grenzen" className={styles.section} aria-labelledby="grenzen-title">
      <div className={styles.grenzCard}>
        <div className={styles.grenzHead}>
          <div
            className={`${styles.eyebrow} ${styles.grenzEyebrow}`}
          >
            Telefonische Arbeitgeberakquise
          </div>

          <h2
            id="grenzen-title"
            className={styles.grenzTitle}
          >
            Welche Grenzen gelten für unsere Anrufe?
          </h2>

          <p className={styles.grenzText}>
            Für den Anruf bei einem Unternehmen verlangt § 7 Abs. 2 Nr. 1 UWG eine zumindest
            mutmaßliche Einwilligung. Wir prüfen vor jedem Anruf, welche konkreten Anhaltspunkte
            für ein Interesse an Ihrer Vermittlungsleistung und der telefonischen Ansprache sprechen.
          </p>
        </div>

        <div className={styles.grenzGrid}>
          {GRENZEN.map((grenze) => (
            <div key={grenze.label} className={styles.grenzBlock}>
              <span className={styles.grenzBlockLabel}>{grenze.label}</span>
              <p className={styles.grenzBlockText}>{grenze.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.grenzFoot}>
          <p className={styles.grenzNote}>
            Allgemeine Einordnung, keine Rechtsberatung. Die ausführliche Fassung mit Quellen steht
            im Beitrag zu den rechtlichen Grundlagen.
          </p>
          <Link
            href="/blog/kaltakquise-rechtliche-grundlagen"
            className={`${styles.textLink} ${styles.grenzLink}`}
          >
            Rechtliche Grundlagen im Detail
          </Link>
        </div>
      </div>
    </section>
  )
}
