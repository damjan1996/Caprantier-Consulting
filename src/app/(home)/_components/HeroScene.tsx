import { ArrowDown, Check } from 'lucide-react'
import BookingButton from '@/components/calendly/BookingButton'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import HeroArtwork from './HeroArtwork'
import s from './hero.module.css'

export default function HeroScene() {
  return (
    <section id="einstieg" className={s.hero} aria-labelledby="hero-title">
      <div className={s.grid}>
        <div className={s.copy}>
          <p className={s.origin}>Arbeitgeberakquise für Personalvermittler</p>
          <h1 className={s.title} id="hero-title">
            <span>Sie finden die</span>{' '}
            <span>Fachkräfte.</span>{' '}
            <em>Wir die Arbeitgeber.</em>
          </h1>
          <p className={s.lead}>
            Wir vereinbaren Termine mit Entscheidern, die fest einstellen und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchten.
          </p>
          <div className={s.actions}>
            <BookingButton />
            <a className={s.demo} href="#umsatzrechner">
              <span>Umsatzrechner</span>
              <ArrowDown size={18} aria-hidden />
            </a>
          </div>
          <div className={s.note}>
            <Check size={16} aria-hidden />
            <span><span>Kostenlos · </span>{GESPRAECHSDAUER} Min. mit Nico · Er ruft Arbeitgeber selbst an.</span>
          </div>
        </div>
        <HeroArtwork />
      </div>
    </section>
  )
}
