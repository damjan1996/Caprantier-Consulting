import { BriefcaseBusiness, Building2, Target } from 'lucide-react'
import type { City } from '@/content/cities'
import type { CityAcquisition } from '@/content/city-acquisition'
import TerminButton from '../../_components/TerminButton'
import styles from './kaltakquise.module.css'

export default function MarktScene({
  city,
  acquisition,
}: {
  city: City
  acquisition: CityAcquisition
}) {
  /*
   * Die drei Einträge entstehen aus dem Ortsdatensatz, nicht aus Fließtext in
   * dieser Datei: So bleibt der redaktionelle Teil an einer Stelle, und die
   * Dopplungsprüfung greift auf ihn zu.
   */
  const eintraege = [
    {
      kind: 'Der Markt',
      Marke: Building2,
      titel: `Branchen in ${city.name}`,
      text: acquisition.marktText,
      tags: acquisition.leitbranchen,
    },
    {
      kind: 'Entscheider',
      Marke: Target,
      titel: 'Wen wir ansprechen',
      text: acquisition.zielgruppenText,
      tags: null,
    },
    {
      kind: 'Stellenbeispiel',
      Marke: BriefcaseBusiness,
      titel: acquisition.beispiel.beruf,
      text: acquisition.beispiel.text,
      tags: null,
    },
  ]

  return (
    <section id="markt" className={styles.sceneMarkt} aria-labelledby="markt-title">
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Der Markt vor Ort
            </div>

            <h2
              id="markt-title"
              className={styles.h2}
            >
              Welche Arbeitgeber in {city.name} passen zu Ihren Kandidaten?
            </h2>

            <p className={styles.lead}>
              Sie legen mit uns fest, welche Berufe Sie vermitteln und wie weit der Arbeitsort
              von {city.name} entfernt sein darf. Wir recherchieren passende Arbeitgeber und
              schließen Ihre Bestandskunden vor dem ersten Anruf aus.
            </p>

            <div className={styles.pinAction}>
              <TerminButton label="Suchgebiet besprechen" />
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {eintraege.map((eintrag) => {
                const { Marke } = eintrag
                return (
                  <li key={eintrag.kind} className={styles.sceneItem}>
                    <article className={styles.marktCard}>
                      <div className={styles.marktTop}>
                        <span className={styles.marktMark} aria-hidden="true">
                          <Marke />
                        </span>
                        <h3 className={styles.h3}>{eintrag.titel}</h3>
                        <span className={styles.marktKind}>{eintrag.kind}</span>
                      </div>

                      <p className={styles.marktText}>{eintrag.text}</p>

                      {eintrag.tags && (
                        <div className={styles.marktTags}>
                          {eintrag.tags.map((tag) => (
                            <span key={tag} className={styles.marktTag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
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
