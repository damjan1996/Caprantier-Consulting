import Link from 'next/link'
import { cities } from '@/content/cities'
import styles from './footer.module.css'

// Die Links und Ortsnamen stehen im HTML. Die ausführlichen Stadttexte
// brauchen deshalb kein eigenes JavaScript-Paket in der Fußzeile.
const PREVIEW_COUNT = 6

export default function FooterRegions() {
  const preview = cities.slice(0, PREVIEW_COUNT).map(city => city.name).join(', ')
  return (
    <details className={styles.regions}>
      <summary className={styles.regionsToggle}>
        <span className={styles.regionsLabel}>
          <b>Vertrieb nach Region</b>
          <span>{preview} und {cities.length - PREVIEW_COUNT} weitere</span>
        </span>
        <span className={styles.regionsIcon} aria-hidden="true">
          <span className={styles.regionsGlyph} />
        </span>
      </summary>
      <div className={styles.regionsColumn}>
        <span className={styles.columnTitle}>Vertriebsagentur für Ihre Region</span>
        <div className={styles.cityList}>
          {cities.map(city => (
            <Link key={city.slug} href={'/leistungen/' + city.slug} className={styles.cityLink} prefetch={false}>
              Vertrieb {city.name}
            </Link>
          ))}
        </div>
      </div>
      <p className={styles.regionsNote}>
        Wir arbeiten bundesweit. <Link href="/kontakt">Kontakt für weitere Regionen</Link>
      </p>
    </details>
  )
}
