'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Link from 'next/link'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './wissen.module.css'

const REGELN = [
  {
    zahl: 'Regel 1',
    titel: 'Ein Thema, ein Text',
    text: 'Zur selben Frage gibt es keinen zweiten Beitrag in Kurzform. Wer etwas sucht, soll einen vollständigen Text finden und nicht vier angerissene.',
    folge: 'Das ist der Grund, warum hier wenige Beiträge stehen und keine Themenliste wächst.',
  },
  {
    zahl: 'Regel 2',
    titel: 'Zahlen und Paragraphen mit Herkunft',
    text: 'Wo eine Zahl steht, steht auch, worauf sie beruht. Rechtsfragen nennen den Paragraphen – und dazu den Hinweis, dass eine Einordnung keine Rechtsberatung ist.',
    folge: 'Eine Zahl ohne Herkunft wird gestrichen, nicht gerundet.',
  },
  {
    zahl: 'Regel 3',
    titel: 'Mit KI geschrieben, von Hand geprüft',
    text: 'Die Texte entstehen mit Unterstützung künstlicher Intelligenz und werden vor der Veröffentlichung redaktionell geprüft. Die inhaltliche Verantwortung trägt der im Impressum genannte Anbieter.',
    folge: 'Jeder Beitrag und das Glossar tragen diesen Hinweis sichtbar, mit dem Datum der letzten Prüfung.',
  },
]

export default function HaltungScene() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section
      id="haltung"
      className={styles.sceneHaltung}
      aria-labelledby="haltung-title"
    >
      <div className={styles.sceneStage}>
        <div className={styles.sceneGrid}>
          <div className={styles.sceneCopy}>
            <div className={styles.eyebrow}>
              Wie wir schreiben
            </div>

            <h2
              id="haltung-title"
              className={styles.h2}
            >
              Wie aus einem Telefonat ein Praxisbeispiel wird.
            </h2>

            <p className={styles.lead}>
              Wir greifen Fragen aus der täglichen Akquise auf. Fiktive Gespräche machen die einzelnen Schritte nachvollziehbar und schützen die Daten der Beteiligten.
            </p>

            <div className={styles.pinAction}>
              <button
                type="button"
                className={`${styles.btnDark} ${styles.btnSmall}`}
                onClick={openCalendly}
                onMouseEnter={onHover}
              >
                <span>Frage im Gespräch klären</span>
                <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
              </button>
              <Link
                href="/ki-transparenz"
                className={`${styles.textLink} ${styles.textLinkMuted}`}
              >
                Wo wir KI einsetzen
              </Link>
            </div>
          </div>

          <div className={styles.sceneAside}>
            <ol className={styles.sceneSlot}>
              {REGELN.map((regel) => (
                <li key={regel.zahl} className={styles.sceneItem}>
                  <article className={styles.haltCard}>
                    <span className={styles.haltZahl}>{regel.zahl}</span>
                    <h3 className={styles.haltTitel}>{regel.titel}</h3>
                    <p className={styles.haltText}>{regel.text}</p>
                    <p className={styles.haltFolge}>{regel.folge}</p>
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
