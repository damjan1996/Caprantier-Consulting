import { notFound } from 'next/navigation'
import FragenSection from '@/components/seite/FragenSection'
import { fragen } from './_components/fragen'
import MarktScene from './_components/MarktScene'
import RechtSection from './_components/RechtSection'
import StadtIntro from './_components/StadtIntro'
import TerminScene from '@/components/seite/TerminScene'
import { termin } from './_components/termin'
import UmgebungSection from './_components/UmgebungSection'
import { KALTAKQUISE_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { getCityBySlug, getAllCitySlugs, type City } from '@/content/cities'
import { getCityAcquisition, type CityAcquisition } from '@/content/city-acquisition'
import { generateKaltakquiseFAQSchema, generateBreadcrumbSchema } from '@/lib/schemas'
import { businessInfo } from '@/content/local-seo'
import styles from './_components/kaltakquise.module.css'

/**
 * Kaltakquise nach Stadt — eine Vorlage, fünfzehn Adressen.
 *
 * Aufgebaut wie die Startseite, aber auf die Frage zugeschnitten, mit der
 * jemand hier ankommt: „Kaltakquise <Stadt> für Personalvermittler“.
 *
 * Die Reihenfolge folgt den Fragen in ihrer natürlichen Folge: Was ist das
 * (Einstieg) — passt das zu meiner Stadt (Markt) — darf man das überhaupt
 * (Recht) — was ist sonst noch offen (Fragen) — wo arbeitet ihr noch
 * (Umgebung) — und dann der Abschluss.
 *
 * Bewusst **nicht** übernommen: Problem, Abgrenzung, Referenzen und die vier
 * Leistungen. Die stehen auf Startseite und Leistungsseite. Fünfzehn Kopien
 * derselben Argumente wären genau der Dünn-Content-Fehler, den
 * `docs/archiv/2026-09/ap1-indexierung-befund.md` für den Blog beschreibt.
 */

interface Props {
  params: Promise<{ stadt: string }>
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((stadt) => ({ stadt }))
}

/**
 * JSON-LD der Kaltakquise-Seiten.
 *
 * Die Adressdaten stammen ausnahmslos aus `businessInfo`. Auf
 * `/leistungen/[stadt]` standen sie bis zum 10.09.2026 direkt im JSX – mit
 * einer abweichenden Postleitzahl. Genau das verbietet Abschnitt 3 des
 * Auftrags „Sichtbarkeit“: Widersprüchliche NAP-Angaben schwächen jedes
 * lokale Signal, und der Fehler fällt in strukturierten Daten niemandem auf.
 */
function generateKaltakquiseJsonLd(city: City, acquisition: CityAcquisition) {
  const url = `${businessInfo.website}/kaltakquise/${city.slug}`
  const { address } = businessInfo

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        serviceType: 'Telefonische Arbeitgeberakquise für Personalvermittler',
        name: `Kaltakquise ${city.name} für Personalvermittler`,
        description: `Wir vereinbaren in ${city.name} Termine mit Entscheidern, die aktuell Personal in Festanstellung suchen und Ihre Kandidatenvorschläge prüfen würden.`,
        url,
        provider: {
          '@type': 'LocalBusiness',
          '@id': `${businessInfo.website}/#organization`,
          name: businessInfo.name,
          url: businessInfo.website,
          telephone: businessInfo.phoneInternational,
          email: businessInfo.emailGeneral,
          address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.city,
            postalCode: address.postalCode,
            addressRegion: address.region,
            addressCountry: address.countryCode,
          },
        },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: {
            '@type': 'State',
            name: city.region,
          },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Arbeitgeberakquise in ${city.name} für die Vermittlung in Festanstellung`,
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `Kaltakquise ${city.name}`,
                description: `Wir sprechen in Ihrem Namen mit Arbeitgebern in ${city.name} und klären, welche Stellen sie aktuell fest besetzen möchten.`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `Termine mit Arbeitgebern in ${city.name}`,
                description: 'Wir vereinbaren einen Termin, wenn der Entscheider Ihre Kandidatenvorschläge prüfen würde und mit Ihnen über die offene Stelle sprechen möchte.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `Arbeitgeberrecherche in ${city.name}`,
                description: acquisition.zielgruppenText,
              },
            },
          ],
        },
      },
    ],
  }
}

export default async function KaltakquiseStadtPage({ params }: Props) {
  const { stadt } = await params
  const city = getCityBySlug(stadt)
  const acquisition = city ? getCityAcquisition(city.slug) : undefined

  if (!city || !acquisition) {
    notFound()
  }

  const serviceSchema = generateKaltakquiseJsonLd(city, acquisition)
  /* Wortgleich mit dem Abschnitt „Häufige Fragen“ — beide lesen
     `getKaltakquiseFAQs`. Die Antworten stehen eingeklappt, aber vollständig
     im ausgelieferten HTML; Markup und sichtbarer Text decken sich damit. */
  const faqSchema = generateKaltakquiseFAQSchema(city, acquisition)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Kaltakquise', url: `${businessInfo.website}/kaltakquise` },
    { name: city.name, url: `${businessInfo.website}/kaltakquise/${city.slug}` },
  ])

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <StadtIntro city={city} />
      <MarktScene city={city} acquisition={acquisition} />
      <RechtSection city={city} />
      <FragenSection {...fragen(city, acquisition)} />
      <UmgebungSection city={city} />
      <TerminScene {...termin(city)} />
      <SectionRail sections={KALTAKQUISE_SECTIONS} />
    </div>
  )
}
