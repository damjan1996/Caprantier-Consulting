import { notFound } from 'next/navigation'
import AufwandSection from './_components/AufwandSection'
import FragenSection from '@/components/seite/FragenSection'
import { fragen } from './_components/fragen'
import OrtSection from './_components/OrtSection'
import RegionSection from './_components/RegionSection'
import { inlineImage } from '@/lib/inline-image'
import StadtIntro from './_components/StadtIntro'
import TerminScene from '@/components/seite/TerminScene'
import { termin } from './_components/termin'
import UebergabeScene from './_components/UebergabeScene'
import { STADT_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { getCityBySlug, getAllCitySlugs, hatOrtswissen, type City } from '@/content/cities'
import { generateCityFAQSchema, generateBreadcrumbSchema } from '@/lib/schemas'
import { businessInfo } from '@/content/local-seo'
import { OG_IMAGE_URL } from '@/lib/open-graph'
import styles from './_components/stadt.module.css'

/** Die Stadtseiten erklären die Arbeitsteilung zwischen Agentur und Personalvermittler. */

interface Props {
  params: Promise<{ stadt: string }>
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((stadt) => ({ stadt }))
}

/**
 * JSON-LD der Vertriebs-Stadtseiten.
 *
 * Die Adressdaten stammen ausnahmslos aus `businessInfo`. Bis zum 10.09.2026
 * standen sie hier direkt im JSX — mit einer abweichenden Postleitzahl.
 * Widersprüchliche NAP-Angaben schwächen jedes lokale Signal, und der Fehler
 * fällt in strukturierten Daten niemandem auf.
 *
 * `LocalBusiness` trägt bewusst die Kölner Anschrift und nicht die der Stadt:
 * Es gibt kein Büro vor Ort, und ein vorgetäuschter Standort wäre eine
 * irreführende Angabe. `areaServed` sagt, wofür gearbeitet wird. Das gilt auch
 * für `geo`: Bis zum 05.10.2026 stand hier die Stadtmitte der jeweiligen Stadt,
 * also die Kölner Anschrift mit den Koordinaten von Hamburg.
 */
function generateCityJsonLd(city: City) {
  const url = `${businessInfo.website}/leistungen/${city.slug}`
  const { address } = businessInfo

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${url}#organization`,
        name: businessInfo.name,
        alternateName: `Vertriebsagentur ${city.name} – ${businessInfo.name}`,
        description: `Vertriebsagentur für Personalvermittler. Wir sprechen in ${city.name} Arbeitgeber an, die Personal in Festanstellung suchen.`,
        url,
        logo: `${businessInfo.website}/logo/Logo%20-%20Schwarz.png`,
        // Siehe layout.tsx: kein unbeschriftetes KI-Porträt in strukturierten
        // Daten.
        image: OG_IMAGE_URL,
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
        geo: {
          '@type': 'GeoCoordinates',
          latitude: businessInfo.geo.latitude,
          longitude: businessInfo.geo.longitude,
        },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: {
            '@type': 'State',
            name: city.region,
          },
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        serviceType: 'Arbeitgeberakquise für Personalvermittler',
        name: `Arbeitgeberakquise in ${city.name}`,
        description: `Wir vereinbaren für Personalvermittler Termine mit Entscheidern in ${city.name}, die fest einstellen und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchten.`,
        provider: { '@id': `${url}#organization` },
        areaServed: {
          '@type': 'City',
          name: city.name,
        },
      },
    ],
  }
}

export default async function StadtPage({ params }: Props) {
  const { stadt } = await params
  const city = getCityBySlug(stadt)

  if (!city) {
    notFound()
  }

  const jsonLd = generateCityJsonLd(city)
  /* Wortgleich mit dem Abschnitt „Häufige Fragen“ — beide lesen
     `getCityFAQs`. Die Antworten stehen eingeklappt, aber vollständig im
     ausgelieferten HTML; Markup und sichtbarer Text decken sich damit. */
  const faqSchema = generateCityFAQSchema(city)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Leistungen', url: `${businessInfo.website}/leistungen` },
    { name: city.name, url: `${businessInfo.website}/leistungen/${city.slug}` },
  ])

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <StadtIntro preview={inlineImage('src/assets/previews/nico-sales-call.webp')} city={city} />
      <UebergabeScene />
      {/* Nur mit belegtem Ortswissen aus `city.lokal` — sonst gar nicht. */}
      {hatOrtswissen(city) && <OrtSection city={city} />}
      <RegionSection city={city} />
      <AufwandSection />
      <FragenSection {...fragen(city)} />
      <TerminScene {...termin(city)} />
      <SectionRail sections={STADT_SECTIONS.filter(section => section.id !== 'vor-ort' || hatOrtswissen(city))} />
    </div>
  )
}
