import Link from '@/components/ui/IntentLink'
import type { City } from '@/content/cities'
import { getNearbyCities } from '@/content/cities'
import { industryPages } from '@/content/industries'
import styles from './kaltakquise.module.css'

/**
 * Umgebung, Branchen, Weiterlesen — die interne Verlinkung der Seitenfamilie.
 *
 * Im Fluss, nicht auf einer Bühne: Verweise sind kein Ablauf. Man sucht den
 * eigenen Ort, statt ihn durchzuscrollen (Designleitfaden § 5.2).
 *
 * Bewusst ohne Symbole vor den Verweisen. Die frühere Fassung setzte grüne
 * Haken vor die Branchen und Ortsmarken vor die Städte; § 7 des
 * Designleitfadens nennt das einen Symbolteppich — er trägt nichts und wird
 * zur Tapete. Ein Symbol gibt es nur als Marke einer Karte.
 *
 * Die Verweise entstehen aus `cities` und `industryPages` als Schleife;
 * `scripts/check-internal-links.mjs` sucht genau diese Form, um die
 * Seitenfamilien als verlinkt zu zählen.
 *
 * Der Verweis auf die Schwesterseite derselben Stadt heißt seit dem 01.10.2026
 * „Vertriebsagentur <Stadt>“ statt „Vertrieb auslagern in <Stadt>“ — so beginnt
 * der Titel der Zielseite, und so wird sie gesucht.
 */

/** Drei Beiträge, die zur Frage dieser Seite passen. */
const BEITRAEGE = [
  { slug: 'b2b-kaltakquise-leitfaden', label: 'Leitfaden B2B-Kaltakquise' },
  { slug: 'einwandbehandlung-vertrieb', label: 'Einwandbehandlung im B2B' },
  { slug: 'vertriebsagentur-finden-checkliste', label: 'Vertriebsagentur auswählen' },
]

export default function UmgebungSection({ city }: { city: City }) {

  /*
   * `getNearbyCities` füllt auf, wenn die genannten Nachbarn keine eigene
   * Seite haben. Ohne das ständen Frankfurt und Stuttgart hier ohne einen
   * einzigen Verweis in die Umgebung — ihre drei Nachbarorte gibt es alle
   * nicht als Seite. Die Begründung steht in `src/content/cities.ts`.
   */
  const nachbarn = getNearbyCities(city)

  return (
    <section id="umgebung" className={styles.section} aria-labelledby="umgebung-title">
      <div className={styles.umgebungHead}>
        <div className={styles.eyebrow}>
          Ihr Suchgebiet
        </div>

        <h2
          id="umgebung-title"
          className={styles.h2}
        >
          Wo rund um {city.name} würden Ihre Kandidaten arbeiten?
        </h2>

        <p className={styles.lead}>
          Entscheidend ist der spätere Arbeitsort. Sitzt die Zentrale in einer anderen Stadt,
          prüfen wir, für welche Niederlassung der Arbeitgeber tatsächlich Personal sucht.
        </p>
      </div>

      <div className={styles.umgebungGrid}>
        <div className={styles.umgebungCol}>
          <span className={styles.umgebungColTitle}>Weitere Regionen</span>
          <div className={styles.umgebungLinks}>
            {nachbarn.map((nachbar) => (
              <Link
                key={nachbar.slug}
                href={`/kaltakquise/${nachbar.slug}`}
                className={styles.umgebungLink}
              >
                Kaltakquise {nachbar.name}
              </Link>
            ))}
            <Link href="/kaltakquise" className={styles.umgebungLink}>
              Alle Regionen
            </Link>
          </div>
        </div>

        <div className={styles.umgebungCol}>
          <span className={styles.umgebungColTitle}>Für Personalvermittler</span>
          <div className={styles.umgebungLinks}>
            <Link href={`/leistungen/${city.slug}`} className={styles.umgebungLink}>
              Vertriebsagentur {city.name}
            </Link>
            <Link href="/terminvereinbarung" className={styles.umgebungLink}>
              Termine mit Arbeitgebern
            </Link>
            {industryPages.map((industry) => (
              <Link
                key={industry.slug}
                href={`/branchen/${industry.slug}`}
                className={styles.umgebungLink}
              >
                {industry.shortTitle}
              </Link>
            ))}
            <Link href="/branchen" className={styles.umgebungLink}>
              Branchen im Überblick
            </Link>
          </div>
        </div>

        <div className={styles.umgebungCol}>
          <span className={styles.umgebungColTitle}>Einblicke und Ratgeber</span>
          <div className={styles.umgebungLinks}>
            <Link href="/referenzen" className={styles.umgebungLink}>
              Referenzen aus der Personalvermittlung
            </Link>
            <Link href="/terminrechner" className={styles.umgebungLink}>
              Umsatzpotenzial aus Terminen berechnen
            </Link>
            {BEITRAEGE.map((beitrag) => (
              <Link
                key={beitrag.slug}
                href={`/blog/${beitrag.slug}`}
                className={styles.umgebungLink}
              >
                {beitrag.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <p className={styles.umgebungNote}>
        Sie vermitteln auch außerhalb der aufgeführten Regionen? Wir sprechen bundesweit
        Arbeitgeber für Sie an.
      </p>
    </section>
  )
}
