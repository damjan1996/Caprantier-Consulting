import ClosingScene from './_components/ClosingScene'
import EngagementScene from './_components/EngagementScene'
import { inlineImage } from '@/lib/inline-image'
import LeistungenIntro from './_components/LeistungenIntro'
import RegionsSection from './_components/RegionsSection'
import ServicesScene from './_components/ServicesScene'
import { LEISTUNGEN_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { generateBreadcrumbSchema, generateServicesSchema } from '@/lib/schemas'
import { generateOfferSchema } from '@/content/pricing'
import { businessInfo } from '@/content/local-seo'
import styles from './_components/leistungen.module.css'

/**
 * Leistungen.
 *
 * Die Reihenfolge folgt der Frage, die jemand auf dieser Seite stellt: Was
 * genau macht ihr (Leistungen) — wie werdet ihr beauftragt (Zusammenarbeit) —
 * arbeitet ihr auch bei mir (Regionen) — und dann der Abschluss.
 */
export default function LeistungenPage() {
  /*
   * `Offer`-Markup nur mit freigegebenem Betrag. Ohne Zahl gibt
   * `generateOfferSchema` null zurück — ein Angebot ohne Preis wäre gegenüber
   * Google wertlos und gegenüber dem Leser irreführend.
   */
  const offerSchema = generateOfferSchema(businessInfo.website)

  return (
    <div className={styles.page}>
      {/* Die vier Leistungen — wortgleich mit dem sichtbaren Abschnitt */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServicesSchema()) }}
      />
      {/* Brotkrumen, wie sie im Einstieg auch sichtbar stehen */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: businessInfo.website },
              { name: 'Leistungen', url: `${businessInfo.website}/leistungen` },
            ])
          ),
        }}
      />
      {offerSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }}
        />
      )}

      <LeistungenIntro preview={inlineImage('src/assets/previews/nico-sales-call.webp')} />
      <ServicesScene />
      <EngagementScene />
      <RegionsSection />
      <ClosingScene />
      <SectionRail sections={LEISTUNGEN_SECTIONS} />
    </div>
  )
}
