'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './ueber-uns.module.css'

const EINTRAEGE = [
  {
    kind: 'Vor dem Anruf',
    titel: 'Die richtige Stelle',
    text: 'Vermitteln Sie zum Beispiel Bauleiter für den Straßenbau, hilft Ihnen eine offene Stelle im Wohnungsbau wenig. Deshalb frage ich Sie nach Ihren Fachgebieten.',
    frage: 'Welche Stellen können Sie in Ihrer Region besonders gut besetzen?',
  },
  {
    kind: 'Am Telefon',
    titel: 'Der richtige Ansprechpartner',
    text: 'Eine Anzeige kann noch online stehen, obwohl die Stelle schon besetzt ist. Ich kläre, wer über die Besetzung entscheidet und ob die Stelle noch frei ist.',
    frage: 'Wer entscheidet, ob ein Personalvermittler Kandidaten vorschlagen darf?',
  },
  {
    kind: 'Vor dem Termin',
    titel: 'Ihre Kandidatenvorschläge',
    text: 'Manche Arbeitgeber suchen ausschließlich selbst. In diesem Fall halte ich die Absage fest und lasse Ihren Kalender frei.',
    frage: 'Würde der Entscheider für die offene Stelle Ihre Kandidatenvorschläge prüfen?',
  },
]

export default function HerkunftScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="herkunft"
      className={styles.sceneHerkunft}
      aria-labelledby="herkunft-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Aus der Recruiting-Praxis
            </div>

            <h2
              id="herkunft-title"
              className={styles.h2}
            >
              Eine Stellenanzeige ist erst der Anfang.
            </h2>

            <p className={styles.lead}>
              Mir ist wichtig, dass Sie vor dem Termin wissen, wen der Arbeitgeber sucht
              und mit wem Sie über Ihre Kandidaten sprechen.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Vorgehen durchsprechen</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {EINTRAEGE.map((eintrag) => (
                <li key={eintrag.kind} className={styles.sceneItem}>
                  <article className={styles.herkCard}>
                    <div className={styles.herkTop}>
                      <h3 className={styles.herkTitel}>{eintrag.titel}</h3>
                      <span className={styles.herkKind}>{eintrag.kind}</span>
                    </div>

                    <p className={styles.herkText}>{eintrag.text}</p>

                    <div className={styles.herkBeleg}>
                      <span className={styles.herkBelegLabel}>Die entscheidende Frage</span>
                      <span className={styles.herkBelegText}>{eintrag.frage}</span>
                    </div>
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
