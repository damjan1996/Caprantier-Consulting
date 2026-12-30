import { ArrowRight, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import BookingButton from '@/components/calendly/BookingButton'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import ClosingArtwork from './ClosingArtwork'
import ClosingCopyEmail from './ClosingCopyEmail'
import s from './closing.module.css'

export default function ClosingCta() {
  return (
    <section id="termin" aria-labelledby="termin-title" className={s.closing}>
      <div className={s.grid}>
        <h2 id="termin-title" className={s.title}>
          Wen wollen Sie <em>erreichen?</em>
        </h2>
        <div className={s.content}>
          <p className={s.lead}>
            Erzählen Sie Nico, welche Fachkräfte Sie in Festanstellung vermitteln.
            In {GESPRAECHSDAUER}&nbsp;Minuten klären Sie gemeinsam, welche Arbeitgeber
            zu Ihren Kandidaten passen und was die Akquise kosten würde.
          </p>
          <div className={s.actions}>
            <BookingButton />
            <Link href="/kontakt#formular" className={s.write}>
              Lieber schreiben <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <address className={s.contacts}>
            <a href={'tel:' + businessInfo.phoneInternational} aria-label={'Direkt anrufen ' + businessInfo.phone}>
              <Phone size={17} aria-hidden />
              {businessInfo.phone}
            </a>
            <div className={s.email}>
              <a href={'mailto:' + businessInfo.email}>
                <Mail size={18} aria-hidden />
                {businessInfo.email}
              </a>
              <ClosingCopyEmail email={businessInfo.email} />
            </div>
          </address>
        </div>
        <div className={s.artwork} aria-hidden="true">
          <ClosingArtwork />
        </div>
      </div>
    </section>
  )
}
