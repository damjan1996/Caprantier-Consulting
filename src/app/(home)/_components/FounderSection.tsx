import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import AiGeneratedBadge from '@/components/ui/AiGeneratedBadge'
import { AI_GENERATED_MEDIA_ATTRS } from '@/components/ui/ai-media'
import { businessInfo } from '@/content/local-seo'
import portrait from '@/../public/images/nico-office.jpg'
import { inlineImage } from '@/lib/inline-image'
import FounderFilm from './FounderFilm'
import s from './founder.module.css'

export default function FounderSection() {
  const [firstName, ...surname] = businessInfo.owner.name.split(' ')

  return (
    <section className={s.founder} id="gruender" aria-labelledby="founder-title">
      <div className={s.heading}>
        <p>Gründer und Ihr Ansprechpartner</p>
        <h2 id="founder-title">{firstName} <span>{surname.join(' ')}</span></h2>
      </div>
      <FounderFilm>
        <Image
          src={portrait}
          placeholder={inlineImage('src/assets/previews/nico-office-small.webp')}
          style={{ objectPosition: '50% 20%' }}
          alt={businessInfo.owner.name + ' am Schreibtisch (KI-generiertes Bild)'}
          sizes="(max-width: 760px) 92vw, (max-width: 1344px) 45vw, 612px"
          {...AI_GENERATED_MEDIA_ATTRS}
        />
        <AiGeneratedBadge corner="top-left" className={s.badge} />
      </FounderFilm>
      <div className={s.copy}>
        <p>Ich führe das Erstgespräch und rufe die Arbeitgeber selbst an.</p>
        <p>
          Ich habe rund drei Jahre in der Personaldienstleistung gearbeitet.
          In Ihrem Namen kläre ich, wer gerade Personal in Festanstellung sucht und
          welche Aufgaben Sie von der Suche bis zur Einstellung übernehmen können.
        </p>
        <div className={s.links}>
          <Link href="/ueber-uns">Über Nico und die Agentur <ArrowRight size={18} aria-hidden /></Link>
          <Link href="/wissen/videos">Alle Videos <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  )
}
