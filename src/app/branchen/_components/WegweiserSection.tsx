import Link from '@/components/ui/IntentLink'
import { industryPages } from '@/content/industries'
import styles from './branchen.module.css'

export default function WegweiserSection() {
  return (
    <section id="branchen" className={styles.section} aria-labelledby="branchen-title">
      <div className={styles.wegHead}>
        <div className={styles.eyebrow}>
          Arbeitgeberakquise
        </div>

        <h2
          id="branchen-title"
          className={styles.h2}
        >
          Vom ersten Anruf bis zu Ihrem Termin.
        </h2>

        <p className={styles.lead}>
          Lesen Sie, was wir vor einem Termin klären und wie das Gespräch mit einem
          IT-Arbeitgeber konkret aussehen kann.
        </p>
      </div>

      <div className={styles.wegGrid}>
        {industryPages.map((industry) => (
          <Link
            key={industry.slug}
            href={`/branchen/${industry.slug}`}
            className={styles.wegCard}
          >
            <span className={styles.wegKicker}>{industry.kicker}</span>
            <h3 className={styles.wegTitel}>{industry.headline}</h3>
            <p className={styles.wegText}>{industry.summary}</p>
            <span className={styles.wegMehr}>Mehr erfahren</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
