import { ArrowDownRight } from 'lucide-react'
import AiGeneratedBadge from '@/components/ui/AiGeneratedBadge'
import { AI_GENERATED_MEDIA_ATTRS } from '@/components/ui/ai-media'
import { businessInfo } from '@/content/local-seo'
import { inlineImage } from '@/lib/inline-image'
import s from './artwork.module.css'

export default function HeroArtwork() {
  return (
    <figure className={s.art}>
      {/* Ein fertiger Ausschnitt ohne separate Maske oder Bildwechsel bei der Hydrierung. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        id="hero-portrait"
        src={inlineImage('src/assets/previews/nico-portrait-new.webp')}
        alt={businessInfo.owner.name + ', Gründer von ' + businessInfo.name + ' (KI-generiertes Bild)'}
        className={s.portrait}
        width={640}
        height={744}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        {...AI_GENERATED_MEDIA_ATTRS}
      />
      <figcaption className={s.signature}>
        <a href="#gruender" aria-label={'Mehr über ' + businessInfo.owner.name}>
          <span>{businessInfo.owner.name}<small>Gründer</small></span>
          <ArrowDownRight size={19} aria-hidden />
        </a>
      </figcaption>
      <AiGeneratedBadge className={s.ai} size="sm" />
    </figure>
  )
}
