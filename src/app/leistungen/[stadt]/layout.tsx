import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCityBySlug, getAllCitySlugs, STANDARD_SUCHBEGRIFF } from '@/content/cities'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

interface Props {
  params: Promise<{ stadt: string }>
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((stadt) => ({ stadt }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stadt } = await params
  const city = getCityBySlug(stadt)

  if (!city) {
    notFound()
  }

  const suchbegriff = city.suchbegriff ?? STANDARD_SUCHBEGRIFF
  const title = `${suchbegriff.titel} ${city.name} für Personalvermittler | Carpantier`
  const description = `Wir vereinbaren für Personalvermittler Termine mit Entscheidern in ${city.name}, die fest einstellen und offen für den gesamten Recruiting-Prozess mit Ihnen sind.`
  const url = `${businessInfo.website}/leistungen/${city.slug}`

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

export default function StadtLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
