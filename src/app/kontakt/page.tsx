import { Metadata } from 'next'
import AbgrenzungSection from './_components/AbgrenzungSection'
import DanachScene from './_components/DanachScene'
import FormularSection from './_components/FormularSection'
import KontaktIntro from './_components/KontaktIntro'
import TerminScene from '@/components/seite/TerminScene'
import { TERMIN } from './_components/termin'
import WegeSection from './_components/WegeSection'
import { KONTAKT_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import styles from './_components/kontakt.module.css'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const PAGE_URL = `${businessInfo.website}/kontakt`

const description = `Besprechen Sie Ihre Arbeitgeberakquise für die Vermittlung in Festanstellung mit ${businessInfo.owner.name}. Erstgespräch buchen, schreiben oder anrufen.`

export const metadata: Metadata = {
  title: 'Kontakt und Erstgespräch',
  description,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: `Kontakt | ${businessInfo.name}`,
    description,
    url: PAGE_URL,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

/**
 * Kontaktseite.
 *
 * ## Welche Frage diese Seite beantwortet
 *
 * Nicht „was können die“ (`/leistungen`) und nicht „wer sind die“
 * (`/ueber-uns`), sondern: **Wie nehme ich Kontakt auf, und was passiert
 * dann?** Der zweite Teil ist der, den Kontaktseiten üblicherweise
 * auslassen — er steht hier als eigener Abschnitt.
 *
 * ## Das Formular
 *
 * `FormularSection` ist neu eingekleidet, aber nicht neu gebaut: Feldnamen,
 * Schema (`contactRequestSchema`), Einwilligungstext, Honigtopf, die
 * Ereignisse für die Reichweitenmessung und der Endpunkt `/api/contact`
 * bleiben unverändert. Die Server-Route, ihre Ratenbegrenzung und die
 * Einwilligungsprotokollierung nach Art. 7 Abs. 1 DSGVO sind nicht angefasst.
 *
 * Entfallen ist `src/components/sections/ContactForm.tsx` — dieser Baustein
 * hatte nach dem Umbau keinen Verwender mehr und brachte eine zweite,
 * handgeschriebene Prüfung mit, die dieselben Regeln noch einmal nachbildete.
 */
export default function KontaktPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Kontakt', url: PAGE_URL },
  ])

  /*
   * `ContactPage` verweist auf die Organisation im Wurzel-Layout, statt ihre
   * Angaben zu wiederholen. Zwei Beschreibungen desselben Unternehmens im
   * Markup laufen beim ersten Umformulieren auseinander; die `@id` ist genau
   * dafür da.
   */
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${PAGE_URL}#contact`,
    url: PAGE_URL,
    name: `Kontakt zu ${businessInfo.name}`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <KontaktIntro />
      <WegeSection />
      <FormularSection />
      <AbgrenzungSection />
      <DanachScene />
      <TerminScene {...TERMIN} />
      <SectionRail sections={KONTAKT_SECTIONS} />
    </div>
  )
}
