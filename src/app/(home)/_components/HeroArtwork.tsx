import Image from 'next/image'
import { ArrowDownRight } from 'lucide-react'
import AiGeneratedBadge from '@/components/ui/AiGeneratedBadge'
import { AI_GENERATED_MEDIA_ATTRS } from '@/components/ui/ai-media'
import { businessInfo } from '@/content/local-seo'
import { inlineImage } from '@/lib/inline-image'
import portrait from '@/../public/images/nico-portrait-new.jpg'
import s from './artwork.module.css'

export default function HeroArtwork() {
  return (
    <figure className={s.art}>
      {/* Der Pfad folgt der Silhouette im unveränderten Original (800 × 1071). */}
      <svg width="0" height="0" className={s.mask} aria-hidden="true">
        <defs>
          <clipPath id="nico-outline" clipPathUnits="objectBoundingBox">
            <path transform="scale(.00125 .000933707)" d="
              M195 1071 L210 942 L205 934 L205 947 L186 912 L169 894 L156 877
              Q136 866 129 842 L112 807 Q105 781 119 760 L133 693 L147 658
              Q151 606 169 552 L184 487 Q190 471 208 466 L239 456 L291 432
              Q317 422 331 415 L340 391 L338 366 Q325 350 321 319
              Q311 323 310 304 Q300 276 308 256 Q310 253 314 257
              Q310 185 346 158 Q359 143 382 138 Q399 130 410 134
              Q435 140 453 152 Q478 170 486 201 Q492 227 490 252
              C503 239 510 264 502 295 Q499 317 484 316
              Q483 332 475 351 L475 369 Q486 374 496 390 L519 415
              Q550 424 582 441 L609 452 Q627 459 652 473
              C665 483 667 510 670 523 L669 538 Q685 565 688 592
              L696 621 L705 664 Q719 704 724 761 Q730 801 728 819
              Q738 840 715 873 Q713 880 701 882 L597 911 L622 1071 Z" />
          </clipPath>
        </defs>
      </svg>
      {/* Das fertige Porträt steckt im ersten HTML. Ein Preload des Fallbacks
          würde auch in WebP-Browsern einen zweiten Download auslösen. */}
      <picture>
        <source type="image/webp" srcSet={inlineImage('src/assets/previews/nico-portrait-new.webp')} />
        <Image src={portrait} alt={businessInfo.owner.name + ', Gründer von ' + businessInfo.name + ' (KI-generiertes Bild)'}
          className={s.portrait}
          sizes="(max-width: 560px) 90vw, (max-width: 760px) 500px, (max-width: 1344px) 49vw, 662px"
          loading="eager" fetchPriority="high" decoding="sync"
          {...AI_GENERATED_MEDIA_ATTRS} />
      </picture>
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
