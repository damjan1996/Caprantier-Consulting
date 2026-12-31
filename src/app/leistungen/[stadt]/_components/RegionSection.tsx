import Link from '@/components/ui/IntentLink'
import type { City } from '@/content/cities'
import { getNearbyCities } from '@/content/cities'
import { industryPages } from '@/content/industries'
import { referenzen } from '@/content/case-studies'
import styles from './stadt.module.css'

/**
 * Der Markt vor Ort — im Fluss.
 *
 * Trägt `city.regionalText`, den ortsbezogenen Text **dieser** Familie.
 * `scripts/check-content-duplication.mjs` prüft, dass er sich nicht mit
 * `marktText` aus `city-acquisition.ts` überschneidet — dem Text, den die
 * Schwesterseite `/kaltakquise/[stadt]` zeigt. Zwei Stadtseiten je Ort
 * funktionieren nur, solange sie Verschiedenes sagen.
 *
 * Keine Bühne: ein Absatz und eine Verweisliste sind kein Ablauf
 * (Designleitfaden § 5.2).
 *
 * Die Nachbarorte kommen aus `getNearbyCities` — `nearbyAreas` nennt die
 * geografischen Nachbarn, nicht die vorhandenen Seiten; die Begründung steht
 * in `src/content/cities.ts`.
 *
 * Die dritte Spalte kam am 01.10.2026 dazu, nach dem Vorbild der
 * Schwesterseite: Bis dahin verwies keine der fünfzehn Seiten auf einen
 * Fachbeitrag. Die Auswahl folgt der Frage dieser Familie („soll ich den
 * Vertrieb abgeben?“) und unterscheidet sich bewusst von den drei Beiträgen
 * auf `/kaltakquise/[stadt]` — zwei davon hatten zuvor nur vier bis fünf
 * eingehende Verweise.
 *
 * „Passend dazu“ führt seit dem Search-Console-Abgleich vom 01.10.2026 auch auf
 * die beiden Familien-Einstiege `/kaltakquise` und `/branchen`. Beide kannte
 * Google zu dem Zeitpunkt nicht; diese Seiten dagegen stehen bis auf Dortmund
 * im Index.
 */

/** Drei Beiträge, die zur Frage dieser Seite passen. */
const BEITRAEGE = [
  { slug: 'vertrieb-auslagern-kosten-vorteile', label: 'Was Vertrieb auslagern kostet' },
  { slug: 'vertriebsteam-aufbauen-recruiting', label: 'Eigenes Vertriebsteam oder Agentur' },
  { slug: 'b2b-leadgenerierung-kanaele', label: 'Welcher Akquisekanal wann trägt' },
]

export default function RegionSection({ city }: { city: City }) {
  const nachbarn = getNearbyCities(city)

  return (
    <section id="region" className={styles.section} aria-labelledby="region-title">
      <div className={styles.regionHead}>
        <div className={styles.eyebrow}>
          Ihr Markt vor Ort
        </div>

        <h2
          id="region-title"
          className={styles.h2}
        >
          Welche Arbeitgeber in {city.name} passen zu Ihren Kandidaten?
        </h2>

        <p className={styles.lead}>
          Entscheidend ist der Arbeitsort der ausgeschriebenen Stelle. Sie legen mit uns fest,
          welche Standorte Ihre Kandidaten erreichen können und welche Berufsprofile für
          Sie infrage kommen.
        </p>
      </div>

      <div className={styles.regionCard}>
        <span className={styles.regionCardLabel}>{city.name} im Überblick</span>
        <p className={styles.regionText}>
          {city.regionalText}
        </p>
      </div>

      <div className={styles.regionCols}>
        <div className={styles.regionCol}>
          <span className={styles.regionColTitle}>In der Nähe</span>
          <div className={styles.regionLinks}>
            {nachbarn.map((nachbar) => (
              <Link
                key={nachbar.slug}
                href={`/leistungen/${nachbar.slug}`}
                className={styles.regionLink}
              >
                Vertriebsagentur {nachbar.name}
              </Link>
            ))}
            <Link href="/leistungen" className={styles.regionLink}>
              Alle Leistungen im Überblick
            </Link>
          </div>
        </div>

        <div className={styles.regionCol}>
          <span className={styles.regionColTitle}>Passend dazu</span>
          <div className={styles.regionLinks}>
            {/* Die Schwesterseite zum selben Ort: dort geht es um den Anruf
                selbst und um seine Zulässigkeit, hier um die Zusammenarbeit. */}
            <Link href={`/kaltakquise/${city.slug}`} className={styles.regionLink}>
              Kaltakquise in {city.name}
            </Link>
            <Link href="/terminvereinbarung" className={styles.regionLink}>Termine mit Arbeitgebern</Link>
            <Link href="/kaltakquise" className={styles.regionLink}>
              Kaltakquise nach Standort
            </Link>
            {industryPages.map((industry) => (
              <Link
                key={industry.slug}
                href={`/branchen/${industry.slug}`}
                className={styles.regionLink}
              >
                {industry.shortTitle}
              </Link>
            ))}
            <Link href="/branchen" className={styles.regionLink}>
              Branchen im Überblick
            </Link>
          </div>
        </div>

        <div className={styles.regionCol}>
          <span className={styles.regionColTitle}>Zum Weiterlesen</span>
          <div className={styles.regionLinks}>
            <Link href="/referenzen" className={styles.regionLink}>
              Referenzen – {referenzen.jungwild.name} und {referenzen.jukeTalents.name}
            </Link>
            {BEITRAEGE.map((beitrag) => (
              <Link key={beitrag.slug} href={`/blog/${beitrag.slug}`} className={styles.regionLink}>
                {beitrag.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
