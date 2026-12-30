import Link from 'next/link'
import type { City } from '@/content/cities'
import styles from './kaltakquise.module.css'

/**
 * Der rechtliche Rahmen — im Fluss, auf dunkler Karte.
 *
 * Auf dieser Seitenfamilie ist der Rechtsrahmen das, was auf der Startseite
 * „Dafür nicht“ ist: die Stelle, an der die Seite absagt. Deshalb bekommt er
 * dieselbe Behandlung — eine dunkle Fläche, volles Gewicht, nicht kleingedruckt
 * unter den Aufruf geschoben.
 *
 * Keine Bühne: Die drei Fälle (Unternehmen, Verbraucher, Werbe-E-Mail) gehören
 * zum Vergleich nebeneinander, und genau dafür sagt der Designleitfaden § 5.2
 * „lass es“.
 *
 * Die Formulierungen folgen dem Textleitfaden § 7.1: nie ohne Paragraphen, nie
 * verkürzt auf „Kaltakquise ist im B2B erlaubt“, und **immer** mit dem Hinweis,
 * dass das keine Rechtsberatung ist.
 */

/** Telefonische Ansprache und Werbung per E-Mail. */
const FAELLE = [
  {
    label: 'Unternehmen',
    text: 'Vor dem Anruf müssen konkrete Anhaltspunkte dafür sprechen, dass der Arbeitgeber an Ihrer Vermittlungsleistung und der telefonischen Ansprache interessiert ist.',
  },
  {
    label: 'Verbraucher',
    text: 'Hier braucht es eine vorherige ausdrückliche Einwilligung. Privatpersonen rufen wir deshalb grundsätzlich nicht an.',
  },
  {
    label: 'Werbe-E-Mail',
    text: 'Die Erleichterung gilt allein für den Anruf. Für Werbung per elektronischer Post gibt es sie auch im B2B nicht.',
  },
]

export default function RechtSection({ city }: { city: City }) {
  return (
    <section id="recht" className={styles.section} aria-labelledby="recht-title">
      <div className={styles.rechtCard}>
        <div className={styles.rechtHead}>
          <div
            className={`${styles.eyebrow} ${styles.rechtEyebrow}`}
          >
            Rechtlicher Rahmen
          </div>

          <h2
            id="recht-title"
            className={styles.rechtTitle}
          >
            Welche Einwilligung braucht ein Anruf beim Arbeitgeber?
          </h2>

          <p className={styles.rechtText}>
            § 7 Abs. 2 Nr. 1 UWG unterscheidet ausdrücklich zwischen Verbrauchern und sonstigen
            Marktteilnehmern. Gegenüber einem Unternehmen genügt eine{' '}
            <b>zumindest mutmaßliche Einwilligung</b>, gegenüber Verbrauchern braucht es eine
            vorherige ausdrückliche. Datenschutzrechtlich stützen wir uns auf das berechtigte
            Interesse nach Art. 6 Abs. 1 lit. f DSGVO.
          </p>
        </div>

        <div className={styles.rechtGrid}>
          {FAELLE.map((fall) => (
            <div key={fall.label} className={styles.rechtBlock}>
              <span className={styles.rechtBlockLabel}>{fall.label}</span>
              <p className={styles.rechtBlockText}>{fall.text}</p>
            </div>
          ))}
        </div>

        <p className={styles.rechtText}>
          Die Beweislast liegt beim werbenden Unternehmen. Deshalb braucht jeder Anruf in{' '}
          {city.name} einen nachvollziehbaren Bezug zum Angebot, und wir rufen mit korrekt
          übermittelter Rufnummer an – eine manipulierte Vorwahl ist ein eigener Verstoß.
        </p>

        <div className={styles.rechtFoot}>
          <p className={styles.rechtNote}>
            Allgemeine Einordnung, keine Rechtsberatung. Die ausführliche Fassung mit Quellen steht
            im Beitrag zu den rechtlichen Grundlagen.
          </p>
          <Link
            href="/blog/kaltakquise-rechtliche-grundlagen"
            className={`${styles.textLink} ${styles.rechtLink}`}
          >
            Rechtliche Grundlagen im Detail
          </Link>
        </div>
      </div>
    </section>
  )
}
