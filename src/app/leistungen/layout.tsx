import { Metadata } from 'next'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const title = 'Arbeitgeberakquise auslagern'
const description =
  'Wir vereinbaren für Sie Termine mit Arbeitgebern, die fest einstellen und offen für Kandidatenvorschläge und den gesamten Recruiting-Prozess mit Ihnen sind.'
const url = `${businessInfo.website}/leistungen`

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `${title} | ${businessInfo.name}`,
    description,
    url,
  },
  alternates: {
    canonical: url,
  },
}

export default function LeistungenLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
