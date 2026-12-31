'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Link from '@/components/ui/IntentLink'
import { ClipboardCheck, FileSignature, PhoneOutgoing } from 'lucide-react'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './stadt.module.css'

const SCHRITTE = [
  {
    kind: 'Gemeinsam',
    Marke: ClipboardCheck,
    titel: 'Zielunternehmen festlegen',
    text: 'Sie legen fest, welche Stellen Sie besetzen können. Wir recherchieren passende Arbeitgeber und stimmen die Liste vor dem ersten Anruf mit Ihnen ab.',
    punkte: [
      'Berufe und gewünschte Standorte eingrenzen',
      'Aktuelle Stellenanzeigen prüfen',
      'Bestandskunden und weitere Firmen auf Ihrer Sperrliste ausschließen',
      'Firmenliste und Ansprache freigeben',
    ],
    halten: false,
  },
  {
    kind: 'Bei uns',
    Marke: PhoneOutgoing,
    titel: 'Bedarf am Telefon prüfen',
    text: 'Nico klärt, ob die Stelle offen ist und der Entscheider mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchte.',
    punkte: [
      'Zuständigen Entscheider ermitteln',
      'Anforderungen und gewünschten Eintrittstermin erfragen',
      'Gespräch in Ihren Kalender eintragen',
      'Kontaktdaten und Gesprächsnotiz im CRM oder per E-Mail übergeben',
    ],
    halten: true,
  },
  {
    kind: 'Bei Ihnen',
    Marke: FileSignature,
    titel: 'Vermittlung besprechen',
    text: 'Sie führen das Gespräch mit dem Arbeitgeber. Gemeinsam klären Sie, ob und zu welchen Konditionen er Sie mit der Besetzung beauftragt.',
    punkte: [
      'Anforderungsprofil im Detail klären',
      'Vermittlungshonorar verhandeln',
      'Aufgaben von der Suche bis zur Einstellung abstimmen',
      'Rückmeldung zum Termin für die weitere Akquise geben',
    ],
    halten: false,
  },
]

export default function UebergabeScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="uebergabe"
      className={styles.sceneUebergabe}
      aria-labelledby="uebergabe-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Die Übergabe
            </div>

            <h2
              id="uebergabe-title"
              className={styles.h2}
            >
              Wir vereinbaren den Termin. Sie verhandeln den Auftrag.
            </h2>

            <p className={styles.lead}>
              Vor dem Gespräch wissen Sie, wer entscheidet, welche Stelle offen ist und was
              der Arbeitgeber von Ihren Kandidaten erwartet. Ein Termin garantiert weder
              einen Vermittlungsauftrag noch eine Besetzung.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Übergabe durchsprechen</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
              <Link href="/terminvereinbarung" className={styles.textLink}>
                Beispielnotiz ansehen
              </Link>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {SCHRITTE.map((schritt) => {
                const { Marke } = schritt
                return (
                  <li key={schritt.kind} className={styles.sceneItem}>
                    <article
                      className={`${styles.uebCard} ${schritt.halten ? styles.uebCardHalten : ''}`}
                    >
                      <div className={styles.uebTop}>
                        <span className={styles.uebMark} aria-hidden="true">
                          <Marke />
                        </span>
                        <h3 className={styles.h3}>{schritt.titel}</h3>
                        <span className={styles.uebKind}>{schritt.kind}</span>
                      </div>

                      <p className={styles.uebText}>{schritt.text}</p>

                      <ul className={styles.uebList}>
                        {schritt.punkte.map((punkt) => (
                          <li key={punkt}>
                            <span className={styles.uebBullet} aria-hidden="true" />
                            <span>{punkt}</span>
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
