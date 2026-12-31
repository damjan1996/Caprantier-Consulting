import Link from '@/components/ui/IntentLink'
import { MapPin } from 'lucide-react'
import { cities } from '@/content/cities'
import styles from './leistungen.module.css'

/**
 * Einzugsgebiet — bewusst im Fluss, nicht als Bühne.
 *
 * Fünfzehn Verweise sind kein Ablauf und keine Reihenfolge; sie gehören
 * nebeneinander, damit man den eigenen Ort findet, statt ihn durchzuscrollen.
 * Genau der Fall, für den der Designleitfaden § 5.2 „keine Bühne" sagt.
 *
 * Die Verweise entstehen aus `cities` — als Schleife über die Vorlage, nicht
 * als fünfzehn einzelne Zeilen. `scripts/check-internal-links.mjs` sucht diese
 * Schleife, um die Seitenfamilie als verlinkt zu zählen.
 *
 * Der Hinweis darunter verweist seit dem 01.10.2026 auf die beiden anderen
 * Familien-Einstiege — Vorbild ist derselbe Hinweis auf `/kaltakquise`. Vorher
 * führte von dieser Seite kein einziger Verweis zu `/kaltakquise` oder
 * `/branchen`; `/branchen` hatte aus Seiteninhalten genau zwei. Die beiden
 * Branchenseiten selbst sind seit dem Search-Console-Abgleich vom 01.10.2026
 * dabei — Google kannte sie zu dem Zeitpunkt nicht.
 */
export default function RegionsSection() {
  return (
    <section id="regionen" className={styles.section} aria-labelledby="regions-title">
      <div className={styles.regionHead}>
        <div className={styles.eyebrow}>
          Einzugsgebiet
        </div>

        <h2
          id="regions-title"
          className={styles.h2}
        >
          Wo möchten Sie neue Arbeitgeber erreichen?
        </h2>

        <p className={styles.lead}>
          Von Köln aus sprechen wir Arbeitgeber in ganz Deutschland an. Sie legen fest, wo
          Ihre Kandidaten arbeiten möchten und welche Standorte wir in die Suche aufnehmen.
        </p>
      </div>

      <div className={styles.regionGrid}>
        {cities.map((city) => (
          <Link key={city.slug} href={`/leistungen/${city.slug}`} className={styles.regionCard}>
            <span className={styles.regionMark} aria-hidden="true">
              <MapPin />
            </span>
            <span className={styles.regionName}>
              <b>{city.name}</b>
              <span>{city.regionShort}</span>
            </span>
          </Link>
        ))}
      </div>

      <p className={styles.regionNote}>
        Mehr zur <Link href="/kaltakquise">Telefonakquise in Ihrer Region</Link> und zur{' '}
        <Link href="/branchen">Auswahl der Branchen</Link> erfahren Sie auf den Fachseiten.
        Dort zeigen wir auch, wie wir für{' '}
        <Link href="/branchen/personaldienstleister">Personaldienstleister</Link> arbeiten und{' '}
        <Link href="/branchen/it-systemhaeuser">IT-Systemhäuser als Arbeitgeber</Link> ansprechen.{' '}
        Ihre Region fehlt? <Link href="/kontakt">Sprechen Sie uns an.</Link>
      </p>
    </section>
  )
}
