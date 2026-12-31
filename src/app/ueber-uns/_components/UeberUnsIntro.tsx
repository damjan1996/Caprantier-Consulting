'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import Image from 'next/image'
import AiGeneratedBadge from '@/components/ui/AiGeneratedBadge'
import { AI_GENERATED_MEDIA_ATTRS } from '@/components/ui/ai-media'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { businessInfo } from '@/content/local-seo'
import { useCalendly } from '@/components/calendly/CalendlyProvider'
import styles from './ueber-uns.module.css'

import nicoOffice from '@/../public/images/nico-office.jpg'

export default function UeberUnsIntro({ preview }: { preview: `data:image/${string}` }) {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Über uns' }]} />

      <div className={styles.introGrid}>
        <div className={styles.introCopy}>
          <div className={styles.eyebrow}>
            Gründer von {businessInfo.name}
          </div>

          <h1
            id="intro-title"
            className={styles.introTitle}
          >
            Ich bin {businessInfo.owner.name}.
          </h1>

          <p className={styles.lead}>
            Ich habe rund drei Jahre in der Personaldienstleistung gearbeitet. Heute rufe
            ich für Personalvermittler bei Arbeitgebern an, die Fachkräfte in Festanstellung suchen.
          </p>

          <p className={styles.lead}>
            Das Erstgespräch führen Sie direkt mit mir. Auch die Anrufe in Ihrem Namen übernehme
            ich selbst. Ich gebe sie weder an ein Callcenter noch an Junioren weiter.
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
            <span className={styles.metaNote}>Kostenlos und unverbindlich</span>
          </div>

          <div className={styles.introMeta}>
            <span>Sitz in {businessInfo.address.city}</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Bundesweit am Telefon</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>Vermittlung in Festanstellung</span>
          </div>
        </div>

        <div className={styles.portrait}>
          <div className={styles.portraitFrame}>
            <Image
              src={nicoOffice}
              alt={`${businessInfo.owner.name}, Inhaber von ${businessInfo.name} (KI-generiertes Bild)`}
              sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1100px) calc(100vw - 48px), (max-width: 1280px) 37vw, 475px"
              placeholder={preview}
              decoding="sync"
              style={{ objectPosition: 'center 14%' }}
              priority
              fetchPriority="high"
              {...AI_GENERATED_MEDIA_ATTRS}
            />
            {/* Kennzeichnung nach Art. 50 Abs. 4 KI-VO, sichtbar am Bild. */}
            <AiGeneratedBadge corner="top-right" />
          </div>

          <div className={styles.portraitPlate}>
            <span className={styles.portraitName}>
              <b>{businessInfo.owner.name}</b>
              <span>Inhaber</span>
            </span>
            <span className={styles.portraitPlace}>
              <span className={styles.liveDot} aria-hidden="true" />
              {businessInfo.address.city} · bundesweit
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
