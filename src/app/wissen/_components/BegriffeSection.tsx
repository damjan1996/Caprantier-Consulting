import Link from 'next/link'
import { glossarBegriffe } from '@/content/glossar'
import styles from './wissen.module.css'

/**
 * Die Begriffe des Glossars — dichtes Kartenfeld.
 *
 * Alle Begriffe, nicht nur eine Auswahl: Wer hierherkommt, sucht ein
 * bestimmtes Wort, und eine Auswahl von fünf hilft genau dann nicht, wenn man
 * das sechste sucht. Fünfzehn Kurzkarten sind dafür kurz genug.
 *
 * Keine Bühne — Nachschlagewerk, kein Ablauf (Designleitfaden § 5.2).
 *
 * Die Begriffe kommen aus `src/content/glossar.ts`, derselben Quelle wie
 * die Glossarseite und ihr `DefinedTermSet`-Markup. Bis zum 15.09.2026 standen
 * sie als Feld in `src/app/glossar/page.tsx`; ein zweiter Textstand hier wäre
 * beim ersten Redigieren still auseinandergelaufen (Baukasten § 8.3).
 */
export default function BegriffeSection() {
  return (
    <section id="begriffe" className={styles.section} aria-labelledby="begriffe-title">
      <div className={styles.listHead}>
        <div className={styles.eyebrow}>
          Begriffe
        </div>

        <h2
          id="begriffe-title"
          className={styles.h2}
        >
          Von der Arbeitgeberakquise bis zur Besetzungsquote.
        </h2>

        <p className={styles.lead}>
          Im Glossar steht zu jedem Begriff die ausführliche
          Erklärung, bei einigen dazu der passende Beitrag.
        </p>
      </div>

      <div className={styles.begriffGrid}>
        {glossarBegriffe.map((begriff) => (
          <Link
            key={begriff.id}
            href={`/glossar#${begriff.id}`}
            className={styles.begriffCard}
          >
            <span className={styles.begriffTop}>
              <h3 className={styles.begriffName}>{begriff.term}</h3>
              <span className={styles.begriffFach}>{begriff.category}</span>
            </span>
            <p className={styles.begriffText}>{begriff.shortDescription}</p>
          </Link>
        ))}
      </div>

      <div className={styles.listFoot}>
        <Link href="/glossar" className={styles.textLink}>
          Zum vollständigen Glossar
        </Link>
      </div>
    </section>
  )
}
