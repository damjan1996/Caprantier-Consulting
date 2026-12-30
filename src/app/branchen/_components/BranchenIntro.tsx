'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './branchen.module.css'

export default function BranchenIntro() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Fachbereiche' }]} />

      <div className={styles.sectionHead}>
        <div className={styles.sectionHeadCopy}>
          <div className={styles.eyebrow}>
            Fachbereiche der Personalvermittlung
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Welche Berufe vermitteln Sie in Festanstellung?
          </h1>
        </div>

        <p className={styles.lead}>
          Sie nennen uns Ihre Berufsgruppen und Ihre Region. Wir vereinbaren für Sie Termine
          mit Entscheidern, die dort fest einstellen und mit Ihnen über Kandidatenvorschläge
          und den gesamten Recruiting-Prozess sprechen möchten.
        </p>
      </div>

      <div className={styles.actionRow}>
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={openCalendly}
          onMouseEnter={onHover}
        >
          <span>Erstgespräch buchen</span>
          <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
        </button>
        <span className={styles.metaNote}>Kostenlos, direkt mit dem Gründer</span>
      </div>

      <div className={styles.introMeta}>
        <span>Festvermittlung auch als Teilgeschäft</span>
        <span className={styles.dot} aria-hidden="true" />
        <span>Akquise in Ihrer Wunschregion</span>
      </div>
    </section>
  )
}
