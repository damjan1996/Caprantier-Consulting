'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Image from 'next/image'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import AiGeneratedBadge from '@/components/ui/AiGeneratedBadge'
import { AI_GENERATED_MEDIA_ATTRS } from '@/components/ui/ai-media'
import { STANDARD_SUCHBEGRIFF, type City } from '@/content/cities'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './stadt.module.css'

import nicoSalesCall from '@/../public/images/nico-sales-call.jpg'

export default function StadtIntro({ city, preview }: { city: City; preview: `data:image/${string}` }) {
  const { openCalendly, onHover } = useCalendly()
  const suchbegriff = city.suchbegriff ?? STANDARD_SUCHBEGRIFF

  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <div className={styles.introGrid}>
        <div className={styles.introCopy}>
          <Breadcrumbs
            items={[{ label: 'Leistungen', href: '/leistungen' }, { label: city.name }]}
          />

          <div className={styles.eyebrow}>
            Vertriebsagentur {city.name}
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            {suchbegriff.h1} in {city.name} für Personalvermittler.
          </h1>

          <p className={styles.introText}>
            Wir rufen in Ihrem Namen bei Arbeitgebern in {city.name} an. Sie sprechen mit
            Entscheidern, die fest einstellen und für Ihre Kandidatenvorschläge offen sind.
            Nico klärt auch, ob Sie den gesamten Recruiting-Prozess übernehmen können.
          </p>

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
            <span>Unverbindlich</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Maximal 5 Kunden gleichzeitig</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Telefonstart meist nach 10–14 Tagen</span>
          </div>
        </div>

        <div className={styles.introVisual}>
          <Image
            src={nicoSalesCall}
            alt="Nico-Luca Carpantier im Akquisegespräch am Telefon (KI-generiertes Bild)"
            sizes="(max-width: 452px) calc(100vw - 32px), (max-width: 1100px) 420px, (max-width: 1280px) 37vw, 475px"
            placeholder={preview}
            decoding="sync"
            style={{ objectPosition: 'top center' }}
            priority
            fetchPriority="high"
            {...AI_GENERATED_MEDIA_ATTRS}
          />
          {/* Transparenzhinweis nach Art. 50 Abs. 4 KI-VO */}
          <AiGeneratedBadge corner="top-right" />
        </div>
      </div>
    </section>
  )
}
