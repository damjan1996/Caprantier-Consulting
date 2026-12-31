import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import Link from 'next/link'
import { YOUTUBE_CHANNEL_URL } from '@/lib/youtube'
import CookieSettingsButton from '@/components/consent/CookieSettingsButton'
import FooterRegions from './FooterRegions'
import styles from './footer.module.css'

import { inlineImage } from '@/lib/inline-image'

/**
 * Fußzeile.
 *
 * Vier Spalten, darunter die eingeklappten Stadt-Seiten und die Fußleiste.
 * Bewusst ohne Symbole vor den Einträgen: Die Fußzeile ist eine Linkliste,
 * kein Kontaktformular — ein Umschlag und eine Kartennadel tragen dort nichts
 * bei, was die Beschriftung nicht schon sagt.
 *
 * Das Verzeichnis der Verweise ist länger als im Entwurf. Kaltakquise,
 * Fachbereiche und Referenzen sind eigene Seitenfamilien und brauchen von jeder
 * Seite aus einen Verweis — ohne den waren sie nur über die Sitemap
 * erreichbar. Das Layout stammt aus dem Entwurf, der Bestand aus der Website.
 */

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Leistungen', href: '/leistungen' },
  { name: 'Kaltakquise', href: '/kaltakquise' },
  { name: 'Branchen', href: '/branchen' },
  { name: 'Referenzen', href: '/referenzen' },
  { name: 'Wissen', href: '/wissen' },
  { name: 'Blog', href: '/blog' },
  { name: 'Videos', href: '/wissen/videos' },
  { name: 'Glossar', href: '/glossar' },
  { name: 'Über uns', href: '/ueber-uns' },
  { name: 'Kontakt', href: '/kontakt' },
]

const services = [
  { name: 'Telefonakquise', href: '/kaltakquise' },
  { name: 'Arbeitgebertermine', href: '/terminvereinbarung' },
  { name: 'Umsatzrechner', href: '/terminrechner' },
  { name: 'Akquise auslagern', href: '/leistungen' },
  { name: 'Arbeitgeberakquise', href: '/branchen/personaldienstleister' },
  { name: 'IT-Festvermittlung', href: '/branchen/it-systemhaeuser' },
]

const legal = [
  { name: 'Impressum', href: '/impressum' },
  { name: 'Datenschutz', href: '/datenschutz' },
  { name: 'KI-Transparenz', href: '/ki-transparenz' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href="/" prefetch={false} className={styles.brandMark}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={inlineImage('src/assets/previews/brand.png')}
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
            />
            <span>
              Carpantier<span className={styles.brandDot}>.</span>
            </span>
          </Link>

          <p className={styles.brandText}>
            Nico Carpantier vereinbart für Personalvermittler Gespräche mit Arbeitgebern, die Mitarbeiter fest einstellen möchten.
          </p>

          <div className={styles.brandLinks}>
            <a href={'tel:' + businessInfo.phoneInternational}>{businessInfo.phone}</a>
            <a href={'mailto:' + businessInfo.emailGeneral}>{businessInfo.emailGeneral}</a>
            <span className={styles.brandPlace}>{businessInfo.address.street}, {businessInfo.address.postalCode} {businessInfo.address.city}</span>
            {/* Reiner Verweis: Es wird nichts von YouTube geladen, solange
                niemand darauf klickt. */}
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkMuted}
            >
              YouTube-Kanal
            </a>
          </div>
        </div>

        <nav className={styles.column} aria-label="Navigation">
          <span className={styles.columnTitle}>Navigation</span>
          {navigation.map((item) => (
            <Link prefetch={false} key={item.href + item.name} href={item.href} className={styles.link}>
              {item.name}
            </Link>
          ))}
        </nav>

        <nav className={styles.column} aria-label="Vertrieb & Akquise">
          <span className={styles.columnTitle}>Vertrieb &amp; Akquise</span>
          {services.map((item) => (
            <Link prefetch={false} key={item.name} href={item.href} className={styles.link}>
              {item.name}
            </Link>
          ))}
          <a href="https://ki-vertriebler.de/" className={styles.link}>
            Vertrieb für SaaS, KI und Prozessautomatisierung bei KI-Vertriebler ↗
          </a>
          <Link href="/kontakt" prefetch={false} className={styles.linkAccent}>
            Erstgespräch · {GESPRAECHSDAUER} Min.
          </Link>
        </nav>

        <nav className={styles.column} aria-label="Rechtliches">
          <span className={styles.columnTitle}>Rechtliches</span>
          {legal.map((item) => (
            <Link prefetch={false} key={item.href} href={item.href} className={styles.link}>
              {item.name}
            </Link>
          ))}
          <CookieSettingsButton className={styles.linkButton} withIcon={false} />
        </nav>
      </div>

      <FooterRegions />

      <div className={styles.bottom}>
        <span>&copy; {currentYear} Carpantier Consulting. Alle Rechte vorbehalten.</span>
        <span>Arbeitgeberakquise &middot; Aus Köln für ganz Deutschland</span>
      </div>
    </footer>
  )
}
