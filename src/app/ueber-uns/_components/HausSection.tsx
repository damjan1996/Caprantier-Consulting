import Link from 'next/link'
import { referenzen } from '@/content/case-studies'
import { businessInfo } from '@/content/local-seo'
import styles from './ueber-uns.module.css'

/**
 * „Das Unternehmen“ — die nachprüfbaren Angaben, im Fluss.
 *
 * Der Abschnitt steht zwischen der dunklen Grenzkarte und dem dunklen
 * Abschluss und trennt sie: Zwei dunkle Flächen dürfen nicht aneinandergrenzen
 * (Designleitfaden § 2.2). Er ist deshalb aber kein Füllmaterial — wer auf
 * einer „Über uns“-Seite landet, sucht genau diese Angaben, und sie stehen
 * sonst nur im Impressum, wo niemand sie als Auskunft liest.
 *
 * ## Eine Quelle für Name, Anschrift und Rufnummer
 *
 * Alle Werte kommen aus `businessInfo` (`src/content/local-seo.ts`). Abgetippt
 * wären sie die zweite Quelle, und genau das ist hier schon einmal
 * passiert: Bis zum 10.09.2026 standen zwei verschiedene Postleitzahlen im
 * Umlauf. Im Quelltext fällt so etwas nicht auf.
 *
 * Die beiden Hinweise darunter beantworten die zwei Fragen, die man einem
 * Dienstleister mit Zugriff auf Kontaktdaten zu Recht vorher stellt — und
 * sie verweisen dorthin, wo die ausführliche Antwort steht, statt sie hier
 * ein zweites Mal zu formulieren.
 */
const OEFFNUNGSZEIT = businessInfo.openingHours.monday.replace('-', '–')

export default function HausSection() {
  const angaben = [
    { label: 'Firma', wert: businessInfo.name },
    {
      label: 'Inhaber',
      wert: `${businessInfo.owner.name}, ${businessInfo.owner.title}`,
    },
    {
      label: 'Sitz',
      wert: `${businessInfo.address.street}, ${businessInfo.address.postalCode} ${businessInfo.address.city}`,
    },
    { label: 'Tätigkeitsgebiet', wert: `Bundesweit, Schwerpunkt ${businessInfo.address.region}` },
    { label: 'Erreichbar', wert: `Montag bis Freitag, ${OEFFNUNGSZEIT} Uhr` },
    {
      label: 'Telefon',
      wert: <a href={`tel:${businessInfo.phoneInternational}`}>{businessInfo.phoneFormatted}</a>,
    },
    {
      label: 'E-Mail',
      wert: <a href={`mailto:${businessInfo.emailGeneral}`}>{businessInfo.emailGeneral}</a>,
    },
    {
      label: 'LinkedIn',
      wert: (
        <a href={businessInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
          {businessInfo.name}
        </a>
      ),
    },
  ]

  return (
    <section id="haus" className={styles.section} aria-labelledby="haus-title">
      <div className={styles.hausHead}>
        <div className={styles.eyebrow}>
          Das Unternehmen
        </div>

        <h2
          id="haus-title"
          className={styles.h2}
        >
          {businessInfo.name} in {businessInfo.address.city}
        </h2>

        <p className={styles.lead}>
          Zu meinen <Link href="/referenzen" className={styles.referenceLink}>Referenzen aus der Personalvermittlung</Link>{' '}
          zählen {referenzen.jungwild.name} und {referenzen.jukeTalents.name}.
        </p>
      </div>

      <dl className={styles.hausGrid}>
        {angaben.map((angabe) => (
          <div key={angabe.label} className={styles.hausZeile}>
            <dt className={styles.hausLabel}>{angabe.label}</dt>
            <dd className={styles.hausWert}>{angabe.wert}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.hausNotes}>
        <div className={styles.hausNote}>
          <h3 className={styles.hausNoteTitel}>Datenschutz vor dem ersten Anruf</h3>
          <p className={styles.hausNoteText}>
            Wir verarbeiten Kontaktdaten in Ihrem Auftrag. Dafür steht vor Projektbeginn ein
            Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Welche Daten dabei anfallen und wie
            lange sie bleiben, steht in der Datenschutzerklärung.
          </p>
          <Link href="/datenschutz" className={styles.textLink}>
            Zur Datenschutzerklärung
          </Link>
        </div>

        <div className={styles.hausNote}>
          <h3 className={styles.hausNoteTitel}>KI-generierte Porträts</h3>
          <p className={styles.hausNoteText}>
            Die Porträts auf dieser Website sind mit künstlicher Intelligenz erzeugt und am Bild
            selbst gekennzeichnet, wie es Art. 50 Abs. 4 KI-VO verlangt. Wo sonst KI im Einsatz
            ist – und wo ausdrücklich nicht –, steht in der Transparenzerklärung.
          </p>
          <Link href="/ki-transparenz" className={styles.textLink}>
            Zur KI-Transparenz
          </Link>
        </div>
      </div>

      <div className={styles.hausFoot}>
        <Link href="/impressum" className={styles.textLink}>
          Impressum
        </Link>
        <Link href="/kontakt" className={`${styles.textLink} ${styles.textLinkMuted}`}>
          Kontakt aufnehmen
        </Link>
      </div>
    </section>
  )
}
