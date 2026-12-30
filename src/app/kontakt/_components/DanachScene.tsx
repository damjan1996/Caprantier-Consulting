import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Link from 'next/link'
import styles from './kontakt.module.css'

const STATIONEN = [
  {
    wann: 'Beim Absenden',
    titel: 'Wir erhalten Ihre Nachricht per E-Mail.',
    text: 'Das Formular sendet Ihre Angaben über Brevo an unser Postfach. Wir nutzen sie, um Ihre Anfrage zu beantworten.',
    grundLabel: 'Für einen Rückruf',
    grund: 'Ihre Telefonnummer ist freiwillig. Sie können das Feld leer lassen, wenn Sie eine Antwort per E-Mail wünschen.',
  },
  {
    wann: 'In der Regel innerhalb eines Werktags',
    titel: 'Sie erhalten eine Einschätzung.',
    text: 'Wir prüfen, ob wir für die Berufe und Regionen, die Sie genannt haben, passende Arbeitgeber ansprechen können. Falls das schwierig wird, erklären wir Ihnen, warum.',
    grundLabel: 'Wenn es passt',
    grund: `Wir schlagen Ihnen ein kostenloses Erstgespräch mit Nico vor. Planen Sie dafür ${GESPRAECHSDAUER} Minuten ein.`,
  },
  {
    wann: 'Wenn die Anfrage erledigt ist',
    titel: 'Wir löschen Ihre Nachricht.',
    text: 'Wenn eine gesetzliche Aufbewahrungsfrist gilt, löschen wir die Daten nach Ablauf dieser Frist.',
    grundLabel: 'Ihre Einwilligung',
    grund: 'Sie können Ihre Einwilligung jederzeit formlos widerrufen. Die Einzelheiten finden Sie in unserer Datenschutzerklärung.',
  },
]

export default function DanachScene() {
  return (
    <section
      id="danach"
      className={styles.sceneDanach}
      aria-labelledby="danach-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Was danach passiert
            </div>

            <h2
              id="danach-title"
              className={styles.h2}
            >
              So bearbeiten wir Ihre Anfrage.
            </h2>

            <p className={styles.lead}>
              Für eine erste Einschätzung reichen Angaben zu Ihrem Tätigkeitsgebiet.
              Daten Ihrer Kunden oder Kandidaten brauchen wir dafür nicht.
            </p>

            <div className={styles.pinAction}>
              <Link href="/datenschutz" className={styles.textLink}>
                Die vollständige Datenschutzerklärung
              </Link>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {STATIONEN.map((station) => (
                <li key={station.wann} className={styles.sceneItem}>
                  <article className={styles.danachCard}>
                    <div className={styles.danachTop}>
                      <h3 className={styles.danachTitel}>{station.titel}</h3>
                      <span className={styles.danachWann}>{station.wann}</span>
                    </div>

                    <p className={styles.danachText}>{station.text}</p>

                    <div className={styles.danachGrund}>
                      <span className={styles.danachGrundLabel}>{station.grundLabel}</span>
                      <span className={styles.danachGrundText}>{station.grund}</span>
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
