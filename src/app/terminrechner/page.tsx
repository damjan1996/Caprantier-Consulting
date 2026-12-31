import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Link from '@/components/ui/IntentLink'
import { ArrowRight } from 'lucide-react'
import { businessInfo } from '@/content/local-seo'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import { OG_GRUNDWERTE } from '@/lib/open-graph'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import BookingButton from '@/components/calendly/BookingButton'
import Rechner from '@/components/umsatzrechner/Rechner'
import s from '@/components/umsatzrechner/rechner.module.css'

const serif = localFont({
  src: '../fonts/source-serif-4-italic.woff2',
  variable: '--font-editorial',
  weight: '500',
  style: 'italic',
  display: 'optional',
  adjustFontFallback: false,
})

const title = 'Umsatzrechner für Personalvermittler'
const description = 'Berechnen Sie als Personalvermittler den möglichen Honorarumsatz aus Arbeitgeberterminen mit Ihrer Auftragsquote, Besetzungsquote und Ihrem Honorar.'
const url = businessInfo.website + '/terminrechner'
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { ...OG_GRUNDWERTE, title: title + ' | ' + businessInfo.name, url, description },
  twitter: { card: 'summary_large_image', title, description, images: OG_GRUNDWERTE.images },
}

const breadcrumbs = generateBreadcrumbSchema([
  { name: 'Startseite', url: businessInfo.website },
  { name: 'Wissen', url: businessInfo.website + '/wissen' },
  { name: 'Umsatzrechner', url },
])

const calculator = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: title,
  description,
  url,
  applicationCategory: 'BusinessApplication',
  inLanguage: 'de-DE',
  provider: { '@id': businessInfo.website + '/#organization' },
}

export default function TerminrechnerPage() {
  return (
    <div className={serif.variable + ' ' + s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbs, calculator]) }} />
      <div className={s.sky}>
        <div className={s.top}>
          <Breadcrumbs items={[{ label: 'Wissen', href: '/wissen' }, { label: 'Umsatzrechner' }]} />
          <div className={s.intro}>
            <h1>Umsatzpotenzial für <em>Personalvermittler.</em></h1>
            <p>
              Wie viel Honorar könnten Ihre Arbeitgebertermine für Festvermittlungen einbringen?
              Passen Sie die vier Beispielwerte an.
            </p>
          </div>
          <Rechner />
        </div>
      </div>
      <section className={s.section} aria-labelledby="rechnung">
        <div>
          <h2 id="rechnung">Vom Termin zum <em>Honorar.</em></h2>
          <p>
            Nutzen Sie für beide Quoten dieselben Erstgespräche, etwa aus einem früheren
            Quartal. Warten Sie, bis die Arbeitgeber über die Aufträge entschieden haben
            und alle Stellen besetzt oder die Ausschreibungen abgeschlossen sind.
          </p>
          <div className={s.actions}>
            <Link href="/terminvereinbarung#telefon">Beispielanruf beim Arbeitgeber lesen <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
        <dl className={s.guide}>
          <dt>Welche Termine zählen?</dt>
          <dd>
            Zählen Sie jedes geführte Erstgespräch einmal. Der Entscheider sucht aktuell Personal
            in Festanstellung und ist offen für Ihre Kandidatenvorschläge und die Begleitung des gesamten Recruiting-Prozesses.
            Abgesagte Termine und Folgegespräche bleiben außen vor.
          </dd>
          <dt>Wie ermitteln Sie Ihre Quoten?</dt>
          <dd>
            Der Anteil der Gespräche, aus denen ein Auftrag entsteht, ist Ihre Auftragsquote.
            Für die Besetzungsquote teilen Sie die Zahl erfolgreich besetzter Stellen durch die
            Zahl der Aufträge. Der Rechner geht von einer Stelle je Auftrag und höchstens
            einem Auftrag je Gespräch aus.
          </dd>
          <dt>Wie entsteht der Honorarumsatz?</dt>
          <dd>
            Multiplizieren Sie die Termine mit der Auftragsquote, dann mit der Besetzungsquote
            und zuletzt mit Ihrem durchschnittlichen Honorar je Besetzung.
            Bruchteile von Besetzungen sind rechnerische Durchschnittswerte.
            Der Rechner rundet erst den Umsatz auf Cent.
            Kosten und den Zeitpunkt der Zahlung berücksichtigt er nicht.
          </dd>
        </dl>
      </section>
      <section className={s.section} aria-labelledby="gespraech">
        <h2 id="gespraech">Mit welchen Arbeitgebern möchten Sie <em>sprechen?</em></h2>
        <div>
          <p>
            Nennen Sie Nico eine Position und die Region, in der Sie vermitteln.
            Im kostenlosen Erstgespräch nehmen Sie sich {GESPRAECHSDAUER}&nbsp;Minuten Zeit,
            um passende Arbeitgeber und die Kriterien für einen Termin festzulegen.
          </p>
          <div className={s.actions}>
            <BookingButton />
            <Link href="/terminvereinbarung">So vereinbaren wir Termine <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
