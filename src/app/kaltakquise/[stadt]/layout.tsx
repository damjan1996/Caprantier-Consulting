import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCityBySlug, getAllCitySlugs } from '@/content/cities'
import { getCityAcquisition } from '@/content/city-acquisition'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

interface Props {
  params: Promise<{ stadt: string }>
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((stadt) => ({ stadt }))
}

/** Das Stellenbeispiel stammt aus derselben Quelle wie die regionale Marktübersicht. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stadt } = await params
  const city = getCityBySlug(stadt)
  const acquisition = city ? getCityAcquisition(city.slug) : undefined

  if (!city || !acquisition) {
    notFound()
  }

  const title = `Kaltakquise ${city.name} für Personalvermittler | Carpantier`
  const description = `Telefonakquise in ${city.name}. Termine mit Arbeitgebern, die zum Beispiel ${acquisition.beispiel.beruf} fest einstellen möchten und Ihre Kandidatenvorschläge prüfen würden.`
  const url = `${businessInfo.website}/kaltakquise/${city.slug}`

  return {
    title: { absolute: title },
    description,
    openGraph: {
      ...OG_GRUNDWERTE,
      title,
      description,
      url,
    },
    alternates: {
      canonical: url,
      languages: {
        'de-DE': url,
      },
    },
    other: {
      'geo.region': `DE-${city.regionShort}`,
      'geo.placename': city.name,
      'geo.position': `${city.coordinates.latitude};${city.coordinates.longitude}`,
      ICBM: `${city.coordinates.latitude}, ${city.coordinates.longitude}`,
    },
  }
}

export default function KaltakquiseLayout({ children }: { children: React.ReactNode }) {
  return children
}
