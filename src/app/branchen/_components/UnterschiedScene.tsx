'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './branchen.module.css'

const EINTRAEGE = [
  {
    kind: 'Beruf',
    titel: 'Die Aufgaben',
    text: 'Welche Tätigkeiten soll der neue Mitarbeiter eigenständig übernehmen?',
    beleg: [
      { key: 'Buchhaltung', text: 'Geht es um die laufende Buchhaltung oder auch um den Monatsabschluss?' },
      { key: 'Instandhaltung', text: 'Überwiegen Wartungsarbeiten oder die Fehlersuche an Produktionsanlagen?' },
    ],
  },
  {
    kind: 'Region',
    titel: 'Der Arbeitsort',
    text: 'Welcher Standort ist für den Arbeitsweg ausschlaggebend?',
    beleg: [
      { key: 'Buchhaltung', text: 'Wie oft braucht das Team den neuen Kollegen in der Düsseldorfer Zentrale?' },
      { key: 'Instandhaltung', text: 'Liegt der Arbeitsplatz im Werk in Neuss oder wechseln die Einsatzorte?' },
    ],
  },
  {
    kind: 'Entscheidung',
    titel: 'Der Ansprechpartner',
    text: 'Wer entscheidet, ob die Firma Ihre Kandidatenvorschläge prüfen wird?',
    beleg: [
      { key: 'Buchhaltung', text: 'Kann die Leitung des Rechnungswesens direkt mit Ihnen sprechen?' },
      { key: 'Instandhaltung', text: 'Entscheidet die Werkleitung vor Ort oder die zentrale Personalabteilung?' },
    ],
  },
]

export default function UnterschiedScene() {
  const { openCalendly, onHover } = useCalendly()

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
              Zwei Berufe im Vergleich
            </div>

            <h2
              id="unterschied-title"
              className={styles.h2}
            >
              So ändern sich die Fragen am Telefon.
            </h2>

            <p className={styles.lead}>
              Ein Unternehmen sucht einen Buchhalter und einen Instandhalter. An diesem Beispiel
              sehen Sie, was wir je nach Stelle mit dem Arbeitgeber besprechen können.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Fachbereich besprechen</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {EINTRAEGE.map((eintrag) => (
                <li key={eintrag.kind} className={styles.sceneItem}>
                  <article className={styles.untCard}>
                    <div className={styles.untTop}>
                      <h3 className={styles.untTitel}>{eintrag.titel}</h3>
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
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
