import Breadcrumbs from '@/components/ui/Breadcrumbs'
import styles from './wissen.module.css'

/**
 * Einstieg der Wissensseite.
 *
 * Kein Schaubild — hier gibt es nichts vorzuführen, was die Seite selbst
 * behauptet; die Belege sind die Texte eine Ebene tiefer. Statt eines Bildes,
 * das nichts zeigt, trägt der Einstieg das Abschnittsgerüst der Grundlage
 * (Designleitfaden § 9.1, Familien-Einstieg).
 *
 * Auch **kein Aufruf zum Buchen.** Wer auf dieser Seite ankommt, will lesen,
 * nicht kaufen; ein Terminknopf über der Beitragsliste stünde im Weg. Der eine
 * Aufruf der Seite steht im Abschluss, dort wo er hingehört.
 *
 * Die Zahlen in der Merkmalszeile werden übergeben, nicht abgetippt: Sie
 * ändern sich mit jedem neuen Beitrag und jedem neuen Begriff.
 */
export default function WissenIntro({
  beitraege,
  begriffe,
}: {
  beitraege: number
  begriffe: number
}) {
  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Wissen' }]} />

      <div className={styles.sectionHead}>
        <div className={styles.sectionHeadCopy}>
          <div className={styles.eyebrow}>
            Beiträge, Videos, Begriffe
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Wie Sie als Personalvermittler Arbeitgeber gewinnen.
          </h1>
        </div>

        <p className={styles.lead}>
          Wie erreichen Sie den richtigen Entscheider? Was fragen Sie bei einer offenen Stelle? Und wann lohnt sich ein Termin? Hier finden Sie Gesprächsbeispiele und Antworten aus der Telefonakquise.
        </p>
      </div>

      <div className={styles.introMeta}>
        <span>{beitraege} Beiträge</span>
        <span className={styles.dot} aria-hidden="true" />
        <span>{begriffe} Begriffe</span>
        <span className={styles.dot} aria-hidden="true" />
        <span>Videos aus der laufenden Arbeit</span>
      </div>
    </section>
  )
}
