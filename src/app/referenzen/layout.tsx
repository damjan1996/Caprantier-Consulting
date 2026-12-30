import type { Metadata } from 'next'
import { enthaeltBeispiele, referenzen } from '@/content/case-studies'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const url = `${businessInfo.website}/referenzen`
const title = 'Referenzen aus der Personalvermittlung'
const { jungwild, jukeTalents } = referenzen
const { anzahl, zeitraum } = jungwild.ergebnis
const description = `Für ${jungwild.name} haben wir ${anzahl.toLowerCase()} Erstgespräche ${zeitraum} vereinbart. Unsere Referenzen aus der Personalvermittlung umfassen auch ${jukeTalents.name}.`

export const metadata: Metadata = {
  title,
  description,
  robots: enthaeltBeispiele()
    ? { index: false, follow: true }
    : { index: true, follow: true },
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `${title} | ${businessInfo.name}`,
    description,
    url,
  },
  alternates: { canonical: url },
}

export default function ReferenzenLayout({ children }: { children: React.ReactNode }) {
  return children
}
