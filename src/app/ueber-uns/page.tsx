import { Metadata } from 'next'
import GrenzeSection from './_components/GrenzeSection'
import HausSection from './_components/HausSection'
import HerkunftScene from './_components/HerkunftScene'
import TerminScene from '@/components/seite/TerminScene'
import { TERMIN } from './_components/termin'
import { inlineImage } from '@/lib/inline-image'
import UeberUnsIntro from './_components/UeberUnsIntro'
import ZusagenSection from './_components/ZusagenSection'
import { UEBER_UNS_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import styles from './_components/ueber-uns.module.css'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const PAGE_URL = `${businessInfo.website}/ueber-uns`

const description = `${businessInfo.owner.name} ruft für Personalvermittler persönlich bei Arbeitgebern an, die Personal in Festanstellung suchen. Lernen Sie ihn kennen.`

export const metadata: Metadata = {
  title: `Über uns – ${businessInfo.owner.name}`,
  description,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `Über uns | ${businessInfo.name}`,
    description,
    url: PAGE_URL,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

export default function UeberUnsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Über uns', url: PAGE_URL },
  ])

  /*
   * `AboutPage` verweist auf die Organisation im Wurzel-Layout statt ihre
   * Angaben zu wiederholen. Zwei Beschreibungen desselben Unternehmens im
   * Markup laufen beim ersten Umformulieren auseinander; die `@id` ist genau
   * dafür da.
   */
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${PAGE_URL}#about`,
    url: PAGE_URL,
    name: `Über ${businessInfo.name}`,
    description,
    inLanguage: 'de-DE',
    mainEntity: { '@id': `${businessInfo.website}/#organization` },
  }

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <UeberUnsIntro preview={inlineImage('src/assets/previews/nico-office.webp')} />
      <HerkunftScene />
      <ZusagenSection />
      <GrenzeSection />
      {/* „Das Unternehmen" steht zwischen den beiden dunklen Flächen: Die
          Grenzkarte und der Abschluss dürfen nicht aneinandergrenzen
          (Designleitfaden § 2.2). */}
      <HausSection />
      <TerminScene {...TERMIN} />
      <SectionRail sections={UEBER_UNS_SECTIONS} />
    </div>
  )
}
