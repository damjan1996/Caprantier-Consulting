import { Metadata } from 'next'
import GrenzenSection from './_components/GrenzenSection'
import MaerkteSection from './_components/MaerkteSection'
import TerminScene from '@/components/seite/TerminScene'
import { TERMIN } from './_components/termin'
import UebersichtIntro from './_components/UebersichtIntro'
import UnterschiedScene from './_components/UnterschiedScene'
import { KALTAKQUISE_START_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { cities } from '@/content/cities'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import styles from './_components/uebersicht.module.css'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const PAGE_URL = `${businessInfo.website}/kaltakquise`
const title = 'Kaltakquise für Personalvermittler'
const description = `Kaltakquise für Personalvermittler in ${cities.length} Regionen. Wir vereinbaren Termine mit Entscheidern, die fest einstellen und Ihre Kandidatenvorschläge prüfen würden.`

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `${title} | ${businessInfo.name}`,
    description,
    url: PAGE_URL,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

/**
 * Einstieg in die Seitenfamilie `/kaltakquise/[stadt]`.
 *
 * Ohne diese Übersicht wären die fünfzehn Stadtseiten nur über die Sitemap und
 * über die drei Nachbarorte der jeweils anderen Seiten erreichbar. Genau
 * dieser Zustand – Seiten ohne eingehende Verweise – ist im Blog die belegte
 * Ursache dafür gewesen, dass 40 von 52 Beiträgen nie in den Index kamen.
 *
 * Aufgebaut wie die Startseite, aber auf die Aufgabe einer Übersicht
 * zugeschnitten: fünf Abschnitte. Der Wegweiser (die Marktliste) steht weit oben; alles
 * danach beantwortet, warum es die Einzelseiten überhaupt gibt und wo die
 * Arbeit aufhört.
 *
 * Bewusst **nicht** übernommen: der Rechtsrahmen in voller Länge, die vier
 * Leistungen und die häufigen Fragen. Die stehen auf den Stadtseiten, auf
 * `/leistungen` und auf der Startseite. Eine sechzehnte Fassung desselben
 * Textes macht die Seite länger, nicht überzeugender.
 */
export default function KaltakquisePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Kaltakquise', url: PAGE_URL },
  ])

  /*
   * Die fünfzehn Märkte als `ItemList` — wortgleich mit dem sichtbaren
   * Abschnitt „Die Märkte“, weil beide aus `cities` lesen.
   */
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Regionen für die Arbeitgeberakquise von Personalvermittlern',
    itemListElement: cities.map((city, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `Kaltakquise ${city.name} für Personalvermittler`,
      url: `${PAGE_URL}/${city.slug}`,
    })),
  }

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <UebersichtIntro />
      <MaerkteSection />
      <GrenzenSection />
      <UnterschiedScene />
      <TerminScene {...TERMIN} />
      <SectionRail sections={KALTAKQUISE_START_SECTIONS} />
    </div>
  )
}
