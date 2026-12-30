import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Rechner from '@/components/umsatzrechner/Rechner'
import s from './umsatz.module.css'

export default function UmsatzSection() {
  return (
    <section className={s.section} id="umsatzrechner" aria-labelledby="umsatz-title">
      <div className={s.wrap}>
        <div className={s.intro}>
          <div>
            <p className={s.label}>Umsatzrechner</p>
            <h2 id="umsatz-title">Wie viel Honorar <em>ist möglich?</em></h2>
          </div>
          <div>
            <p className={s.lead}>
              Wie viel können Ihre Arbeitgebertermine einbringen?
              Passen Sie die vier Beispielwerte an.
            </p>
            <Link href="/terminrechner#rechnung" className={s.more}>
              So funktioniert die Rechnung <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </div>
        <Rechner heading="h3" />
      </div>
    </section>
  )
}
