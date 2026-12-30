import { Metadata } from 'next'
import BranchenIntro from './_components/BranchenIntro'
import TerminScene from '@/components/seite/TerminScene'
import { TERMIN } from './_components/termin'
import UnterschiedScene from './_components/UnterschiedScene'
import WegweiserSection from './_components/WegweiserSection'
import ZuschnittSection from './_components/ZuschnittSection'
import { BRANCHEN_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { industryPages } from '@/content/industries'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import styles from './_components/branchen.module.css'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const PAGE_URL = `${businessInfo.website}/branchen`
const TITLE = 'Fachbereiche der Personalvermittlung'
const DESCRIPTION =
  'Von der Buchhaltung bis zur IT. So richten wir die Arbeitgeberakquise für Ihre Festvermittlung auf Berufe, Qualifikationen und Regionen aus.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `${TITLE} | ${businessInfo.name}`,
    description: DESCRIPTION,
    url: PAGE_URL,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

export default function BranchenPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Fachbereiche', url: PAGE_URL },
  ])

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Arbeitgeberakquise in der Personalvermittlung',
    itemListElement: industryPages.map((industry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: industry.headline,
      url: `${PAGE_URL}/${industry.slug}`,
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

      <BranchenIntro />
      <ZuschnittSection />
      <UnterschiedScene />
      <WegweiserSection />
      <TerminScene {...TERMIN} />
      <SectionRail sections={BRANCHEN_SECTIONS} />
    </div>
  )
}
