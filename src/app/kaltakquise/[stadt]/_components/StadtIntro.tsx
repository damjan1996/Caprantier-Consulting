import Breadcrumbs from '@/components/ui/Breadcrumbs'
import type { City } from '@/content/cities'
import TerminButton from '../../_components/TerminButton'
import styles from './kaltakquise.module.css'

const TERMINKRITERIEN = [
  {
    label: 'Aktueller Personalbedarf',
    text: 'Der Arbeitgeber bestätigt, welche Stelle er jetzt fest besetzen möchte.',
  },
  {
    label: 'Zuständiger Entscheider',
    text: 'Ihr Gesprächspartner entscheidet über die Zusammenarbeit mit einer Personalvermittlung.',
  },
  {
    label: 'Interesse an Ihren Kandidaten',
    text: 'Der Entscheider würde Ihre Vorschläge prüfen und möchte die Stelle mit Ihnen besprechen.',
  },
]

export default function StadtIntro({ city }: { city: City }) {
  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <div className={styles.introGrid}>
        <div className={styles.introCopy}>
          <Breadcrumbs
            items={[{ label: 'Kaltakquise', href: '/kaltakquise' }, { label: city.name }]}
          />

          <div className={styles.eyebrow}>
            Arbeitgeberakquise für Festanstellungen
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Kaltakquise {city.name} für Personalvermittler
          </h1>

          <p className={styles.introText}>
            Nico Carpantier ruft in Ihrem Namen Arbeitgeber in {city.name} an. Sie erhalten Termine mit
            Entscheidern, die aktuell Personal in Festanstellung suchen und Ihre
            Kandidatenvorschläge prüfen würden.
          </p>

          <div className={styles.actionRow}>
            <TerminButton />
            <span className={styles.metaNote}>Kostenlos, direkt mit dem Gründer</span>
          </div>

          <div className={styles.introMeta}>
            <span>Berufe nach Ihrer Wahl</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Region nach Absprache</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Gesprächsnotiz zum Termin</span>
          </div>
        </div>

        <div className={styles.introDoc}>
          {/* Kein Symbol daneben: Ein Symbol gibt es nur als Marke einer
              Karte, nicht neben einer Beschriftung (Designleitfaden § 7). */}
          <span className={styles.introDocHead}>Was ein Termin voraussetzt</span>

          <ul className={styles.introDocList}>
            {TERMINKRITERIEN.map((zeile) => (
              <li key={zeile.label}>
                <span className={styles.introDocLabel}>{zeile.label}</span>
                <span className={styles.introDocText}>{zeile.text}</span>
              </li>
            ))}
          </ul>

          <span className={styles.introDocNote}>
            Ob Sie einen Vermittlungsauftrag erhalten und welches Honorar Sie vereinbaren,
            klären Sie direkt mit dem Arbeitgeber.
          </span>
        </div>
      </div>
    </section>
  )
}
