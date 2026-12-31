import Link from '@/components/ui/IntentLink'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import TerminButton from './TerminButton'
import styles from './uebersicht.module.css'

/**
 * Einstieg der Kaltakquise-Übersicht.
 *
 * Kurz gehalten und ohne Schaubild. Diese Seite ist ein Wegweiser: Der nächste
 * nützliche Schritt ist die Marktliste darunter, nicht ein weiteres Argument.
 * Ein erfundenes Bild daneben würde die Seite nur um eine Bildschirmhöhe
 * verlängern.
 *
 * Statt einer Grafik trägt der Einstieg das Abschnittsgerüst der Grundlage:
 * Etikett und Überschrift links, Vorspann rechts, unten bündig. Damit füllt
 * Text die Breite.
 */
export default function UebersichtIntro() {
  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Kaltakquise' }]} />

      <div className={styles.sectionHead}>
        <div className={styles.sectionHeadCopy}>
          <div className={styles.eyebrow}>
            Arbeitgeberakquise in ganz Deutschland
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Kaltakquise für Personalvermittler
          </h1>
        </div>

        <p className={styles.lead}>
          Nico Carpantier ruft in Ihrem Namen Arbeitgeber in Ihrer Region an. Sie sprechen mit
          Entscheidern, die aktuell Personal in Festanstellung suchen und Ihre
          Kandidatenvorschläge prüfen würden.
        </p>
      </div>

      <div className={styles.actionRow}>
        <TerminButton />
        <span className={styles.metaNote}>Kostenlos, direkt mit dem Gründer</span>
      </div>

      <div className={styles.introMeta}>
        <a href="#maerkte" className={styles.textLink}>Region auswählen</a>
        <Link href="/referenzen" className={styles.textLink}>Referenzen lesen</Link>
        <Link href="/terminrechner" className={styles.textLink}>Umsatzpotenzial berechnen</Link>
      </div>
    </section>
  )
}
