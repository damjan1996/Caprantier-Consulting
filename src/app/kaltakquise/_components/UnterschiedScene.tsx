import { Building2, CalendarCheck, Users } from 'lucide-react'
import { getCityBySlug } from '@/content/cities'
import { getCityAcquisition } from '@/content/city-acquisition'
import TerminButton from './TerminButton'
import styles from './uebersicht.module.css'

/**
 * Die Belegzeile des ersten Eintrags wird **aus den Ortsdaten gezogen**, nicht
 * abgetippt: Drei Märkte, deren führende Branche kaum unterschiedlicher sein
 * könnte. Wer `city-acquisition.ts` redigiert, ändert damit auch diese Seite —
 * ein abgetippter Beleg wäre beim ersten Umformulieren still veraltet.
 */
const VERGLEICHSORTE = ['dresden', 'hamburg', 'stuttgart']

function leitbranchenBeleg() {
  return VERGLEICHSORTE.map((slug) => {
    const city = getCityBySlug(slug)
    const acquisition = getCityAcquisition(slug)
    return { key: city?.name ?? slug, text: acquisition?.leitbranchen[0] ?? '' }
  }).filter((zeile) => zeile.text)
}

export default function UnterschiedScene() {
  const eintraege = [
    {
      kind: 'Arbeitgeber',
      Marke: Building2,
      titel: 'Wo passt Ihr Profil?',
      text: 'Vermitteln Sie Einkäufer, kann ein Handelshaus ebenso interessant sein wie ein Industriebetrieb. Wir grenzen mit Ihnen ein, in welchen Branchen Ihre Kandidaten Erfahrung haben.',
      beleg: leitbranchenBeleg(),
    },
    {
      kind: 'Entscheider',
      Marke: Users,
      titel: 'Wer kann Sie beauftragen?',
      text: 'Ein Teamleiter kennt die Aufgabe genau. Ob er auch einen Personalvermittler einschalten kann, klären wir am Telefon. Je nach Betrieb können dafür unterschiedliche Personen zuständig sein.',
      beleg: [
        { key: 'Handelshaus', text: 'Inhaber' },
        { key: 'Industriebetrieb', text: 'Personalleiter' },
        { key: 'Niederlassung', text: 'Standortleiter' },
      ],
    },
    {
      kind: 'Termin',
      Marke: CalendarCheck,
      titel: 'Wann buchen wir?',
      text: 'Der Entscheider bestätigt, dass er aktuell jemanden fest einstellen möchte. Er würde Ihre Kandidatenvorschläge prüfen und stimmt einem Gespräch mit Ihnen zu.',
      beleg: [
        { key: 'Ihre Einladung', text: 'Zeit und Kontakt' },
        { key: 'Gesprächsnotiz', text: 'Stelle und Anforderungen' },
        { key: 'Im Termin', text: 'Auftrag und Honorar klären' },
      ],
    },
  ]

  return (
    <section
      id="unterschied"
      className={styles.sceneUnterschied}
      aria-labelledby="unterschied-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Vom Anruf zum Termin
            </div>

            <h2
              id="unterschied-title"
              className={styles.h2}
            >
              Wann lohnt sich ein Gespräch mit dem Arbeitgeber?
            </h2>

            <p className={styles.lead}>
              Eine Stelle kann noch online stehen, obwohl sie längst besetzt ist. Wir fragen
              beim Arbeitgeber nach, wie weit die Suche ist und ob er Ihre Unterstützung
              in Betracht zieht. Einen Vermittlungsauftrag können wir Ihnen nicht garantieren.
            </p>

            <div className={styles.pinAction}>
              <TerminButton label="Terminplanung besprechen" />
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {eintraege.map((eintrag) => {
                const { Marke } = eintrag
                return (
                  <li key={eintrag.kind} className={styles.sceneItem}>
                    <article className={styles.untCard}>
                      <div className={styles.untTop}>
                        <span className={styles.untMark} aria-hidden="true">
                          <Marke />
                        </span>
                        <h3 className={styles.h3}>{eintrag.titel}</h3>
                        <span className={styles.untKind}>{eintrag.kind}</span>
                      </div>

                      <p className={styles.untText}>{eintrag.text}</p>

                      <ul className={styles.untBeleg}>
                        {eintrag.beleg.map((zeile) => (
                          <li key={zeile.key}>
                            <span className={styles.untBelegKey}>{zeile.key}</span>
                            <span>{zeile.text}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
