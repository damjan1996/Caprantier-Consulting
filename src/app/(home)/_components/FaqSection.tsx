import Link from 'next/link'
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react'
import { homeFaqs } from '@/content/home'
import { cities } from '@/content/cities'
import s from './faq.module.css'

const regions = [...cities].sort((a, b) => a.name.localeCompare(b.name, 'de'))

export default function FaqSection() {
  return (
    <section id="fragen" className={s.section} aria-labelledby="faq-title">
      <div className={s.intro}>
        <p className={s.label}>Fragen zur Arbeitgeberakquise</p>
        <h2 id="faq-title">Was Sie vor dem Start <em>wissen sollten.</em></h2>
      </div>
      <div className={s.questions}>
        {homeFaqs.map(({ question, answer, note }, i) => (
          <details key={question} open={i === 0}>
            <summary>
              <h3>{question}<span className={s.toggle} aria-hidden /></h3>
            </summary>
            <div className={s.panel}>
              <div className={s.answer}>
                <p>{answer}</p>
                {note && (
                  <div className={s.note}>
                    <p>{note}</p>
                    <Link href="/blog/kaltakquise-rechtliche-grundlagen">
                      Kaltakquise und Recht <ArrowRight size={17} aria-hidden />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
      <div className={s.regions}>
        <p>Von Köln aus rufen wir Arbeitgeber in den Regionen an, in denen Sie vermitteln.</p>
        <details>
          <summary>
            <MapPin size={18} aria-hidden />
            Alle {regions.length} Regionen
            <ChevronDown size={17} aria-hidden />
          </summary>
          <div className={s.panel}>
            <ul>
              {regions.map(({ name, slug }) => (
                <li key={slug}>
                  <Link href={'/kaltakquise/' + slug} prefetch={false} aria-label={'Kaltakquise ' + name}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/kaltakquise">
              B2B-Kaltakquise nach Region <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </details>
      </div>
    </section>
  )
}
