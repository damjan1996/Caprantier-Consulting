import type { Metadata } from 'next'
import Link from '@/components/ui/IntentLink'
import localFont from 'next/font/local'
import CallScene from './_components/CallScene'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import BookingButton from '@/components/calendly/BookingButton'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { businessInfo } from '@/content/local-seo'
import { cities } from '@/content/cities'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import { OG_GRUNDWERTE } from '@/lib/open-graph'
import s from '@/components/seite/termine.module.css'
import styles from './terminvereinbarung.module.css'

const serif = localFont({
  src: '../fonts/source-serif-4-italic.woff2',
  variable: '--font-editorial',
  weight: '500',
  style: 'italic',
  display: 'optional',
  adjustFontFallback: false,
})

const title = 'Terminvereinbarung für Personalvermittler'
const description = 'Termine mit Entscheidern, die fest einstellen und offen für Ihre Kandidatenvorschläge und die Übernahme des gesamten Recruiting-Prozesses sind.'
const url = businessInfo.website + '/terminvereinbarung'
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...OG_GRUNDWERTE, title: title + ' | ' + businessInfo.name, url, description },
}

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': url + '#service',
  name: title,
  serviceType: 'Telefonische Terminvereinbarung mit Arbeitgebern für die Vermittlung in Festanstellung',
  provider: { '@id': businessInfo.website + '/#organization' },
  areaServed: { '@type': 'Country', name: 'Deutschland' },
  url,
  description,
}

const breadcrumb = generateBreadcrumbSchema([
  { name: 'Startseite', url: businessInfo.website },
  { name: 'Leistungen', url: businessInfo.website + '/leistungen' },
  { name: 'Terminvereinbarung', url },
])

export default function Terminvereinbarung() {
  return (
    <div className={serif.variable + ' ' + s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([service, breadcrumb]) }} />
      <div className={s.sky}>
        <div className={s.top}>
          <Breadcrumbs items={[{ label: 'Leistungen', href: '/leistungen' }, { label: 'Terminvereinbarung' }]} />
          <div className={s.columns}>
            <div className={styles.intro}>
              <h1>Terminvereinbarung für Personalvermittler.</h1>
              <p>Nico ruft in Ihrem Namen Arbeitgeber an, die Personal in Festanstellung suchen. Er klärt, ob der Entscheider offen für Ihre Kandidatenvorschläge ist und sich vorstellen kann, Ihnen den gesamten Recruiting-Prozess anzuvertrauen.</p>
              <BookingButton />
              <small>Kostenlos · {GESPRAECHSDAUER} Minuten mit {businessInfo.owner.name}</small>
            </div>
            <article className={s.paper}>
              <div className={s.label}><CalendarCheck size={22} aria-hidden /> Fiktive Terminübergabe</div>
              <h2>Donnerstag, 10 Uhr</h2>
              <p>Personalleitung · Logistikunternehmen</p>
              <dl>
                <dt>Offene Stelle</dt>
                <dd>Das Unternehmen sucht für sein Lager einen Schichtleiter in Festanstellung. Er muss schon eine Spätschicht geleitet haben.</dd>
                <dt>Am Telefon bestätigt</dt>
                <dd>Die Personalleitung entscheidet selbst. Sie möchte passende Kandidaten kennenlernen und mit Ihnen besprechen, ob Sie den gesamten Recruiting-Prozess übernehmen können.</dd>
                <dt>Im Gespräch klären</dt>
                <dd>Wie groß ist das Team? Wer führt die ersten Interviews? Welches Honorar fällt bei einer Besetzung an?</dd>
              </dl>
              <Link href="#telefon">Den Beispielanruf lesen <ArrowRight size={17} aria-hidden /></Link>
            </article>
          </div>
        </div>
      </div>
      <CallScene />
      <section id="qualifikation" className={s.section}>
        <h2>Wann zählt ein Termin?</h2>
        <div>
          <p>Wir prüfen am Telefon drei Punkte. Erst wenn sie geklärt sind und der Entscheider Thema und Uhrzeit bestätigt, tragen wir das Gespräch in Ihren Kalender ein.</p>
          <h3>Ist die Stelle noch offen?</h3>
          <p>Ob Schichtleiter im Lager oder Administrator im <Link href="/branchen/it-systemhaeuser">IT-Systemhaus</Link> – wir fragen nach, ob die Suche noch läuft, ob eine Festanstellung vorgesehen ist und wann der neue Mitarbeiter anfangen soll.</p>
          <h3>Wer darf Sie beauftragen?</h3>
          <p>Die Lagerleitung kennt die Aufgaben der Spätschicht. In unserem Beispiel entscheidet die Personalleitung, ob sie einen <Link href="/branchen/personaldienstleister">Personalvermittler</Link> beauftragt. Mit ihr vereinbaren wir das Gespräch.</p>
          <h3>Wie weit soll Ihre Unterstützung gehen?</h3>
          <p>Nico fragt, ob der Entscheider Ihre Kandidatenvorschläge prüfen möchte und auch für den gesamten Recruiting-Prozess mit Ihnen offen ist. Dazu gehören die Suche, die Vorauswahl, die Koordination der Gespräche und die Begleitung bis zur Einstellung. Welche Aufgaben Sie übernehmen und zu welchem Honorar, klären Sie im Termin.</p>
          <a className={s.template} href="/vorlagen/terminuebergabe.txt" download>
            Vorlage für die Terminübergabe herunterladen (TXT)
          </a>
        </div>
      </section>
      <section className={s.section}>
        <h2>Wann lohnt sich externe Akquise?</h2>
        <div>
          <p>Wenn Ihr Team viele Bewerbergespräche führt, bleibt oft wenig Zeit, neue Arbeitgeber anzusprechen. Wir recherchieren passende Stellen in Ihren Zielregionen. Ihre Bestandskunden schließen wir vor dem ersten Anruf aus.</p>
          <p>Ein vereinbartes Gespräch garantiert keinen Vermittlungsauftrag. Mit dem <Link href="/terminrechner">Umsatzrechner</Link> schätzen Sie, welchen Honorarumsatz Arbeitgebertermine bei Ihren Auftrags- und Besetzungsquoten ermöglichen.</p>
          <h3>Was kostet ein qualifizierter Termin?</h3>
          <p>Das hängt davon ab, wie viele Arbeitgeber in Ihrer Region passende Stellen besetzen und wie gut die Entscheider erreichbar sind. Im Erstgespräch besprechen wir den Kostenrahmen für einen Pilotversuch, laufende Akquise oder die Abrechnung je qualifiziertem Termin.</p>
          <div className={s.links}>
            <Link href="/blog/vertrieb-auslagern-kosten-vorteile">Kosten intern und extern vergleichen</Link>
            <Link href="/leistungen#preise">Die drei Modelle im Detail</Link>
          </div>
        </div>
      </section>
      <section className={s.section}>
        <h2>Arbeitgeber in Ihrer Region.</h2>
        <div>
          <p>Von {businessInfo.address.city} aus sprechen wir Arbeitgeber in ganz Deutschland an. Wählen Sie Ihre Zielregion für einen Einblick in die <Link href="/kaltakquise">Telefonakquise vor Ort</Link>.</p>
          <div className={s.links}>{cities.map(city => <Link key={city.slug} href={'/kaltakquise/' + city.slug}>{city.name}</Link>)}</div>
          <h3>Welche Stellen besetzen Sie?</h3>
          <p>Bringen Sie eine Stellenanzeige mit, die zu Ihrer Spezialisierung passt. Gemeinsam prüfen wir, wen Sie bei diesem Arbeitgeber ansprechen könnten und welche Fragen vor dem Termin wichtig sind.</p>
          <BookingButton />
        </div>
      </section>
    </div>
  )
}
