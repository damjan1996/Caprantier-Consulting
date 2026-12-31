import Link from '@/components/ui/IntentLink'
import { cities } from '@/content/cities'
import { getCityAcquisition } from '@/content/city-acquisition'
import styles from './uebersicht.module.css'

/**
 * Die fünfzehn Märkte — die Hauptsache dieser Seite.
 *
 * Ohne diese Übersicht wären die Stadtseiten nur über die Sitemap und über die
 * drei Nachbarorte der jeweils anderen Seiten erreichbar. Genau dieser Zustand
 * — Seiten ohne eingehende Verweise — ist im Blog die belegte Ursache dafür
 * gewesen, dass 40 von 52 Beiträgen nie in den Index kamen.
 *
 * Keine Bühne: Man sucht hier seinen Ort, statt ihn durchzuscrollen
 * (Designleitfaden § 5.2). Und keine Ortsmarke je Karte — fünfzehnmal dasselbe
 * Symbol ist ein Teppich und trägt nichts (§ 7).
 *
 * Die Karten entstehen als Schleife über `cities`;
 * `scripts/check-internal-links.mjs` sucht genau diese Form, um die
 * Seitenfamilie als verlinkt zu zählen.
 */
export default function MaerkteSection() {
  return (
    <section id="maerkte" className={styles.section} aria-labelledby="maerkte-title">
      <div className={styles.marktHead}>
        <div className={styles.eyebrow}>
          {cities.length} Regionen im Überblick
        </div>

        <h2
          id="maerkte-title"
          className={styles.h2}
        >
          Wo sollen Ihre Kandidaten arbeiten?
        </h2>

        <p className={styles.lead}>
          Bei der Telefonakquise in NRW klären wir für eine{' '}
          <Link href="/kaltakquise/koeln">Kölner Medienagentur</Link>, wer die Technik
          der Schnittplätze betreut. Bei einer{' '}
          <Link href="/kaltakquise/duesseldorf">Düsseldorfer Niederlassung</Link>{' '}
          fragen wir, wer das Budget für eine Personalvermittlung freigibt.
        </p>
      </div>

      <div className={styles.marktGrid}>
        {cities.map((city) => {
          const acquisition = getCityAcquisition(city.slug)
          return (
            <Link
              key={city.slug}
              href={`/kaltakquise/${city.slug}`}
              className={styles.marktCard}
            >
              <span className={styles.marktTop}>
                <h3 className={styles.marktName}>{city.name}</h3>
                <span className={styles.marktLand}>{city.regionShort}</span>
              </span>
              {acquisition && (
                <p className={styles.marktBranchen}>
                  {acquisition.leitbranchen.slice(0, 3).join(' · ')}
                </p>
              )}
            </Link>
          )
        })}
      </div>

      <p className={styles.marktNote}>
        Ihr Ort oder Ihre Branche fehlt? Wir telefonieren von Köln aus bundesweit. Sie geben
        die Berufe und das Suchgebiet vor. Mehr zum Ablauf finden Sie unter{' '}
        <Link href="/leistungen">Leistungen</Link> und im{' '}
        <Link href="/blog/b2b-kaltakquise-leitfaden">Leitfaden zur B2B-Kaltakquise</Link>.
      </p>
    </section>
  )
}
