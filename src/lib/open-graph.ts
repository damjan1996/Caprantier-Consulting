import type { Metadata } from 'next'
import { businessInfo } from '@/content/local-seo'

// Das Motiv wird über scripts/render-social-card.mjs aus der Startseite gerendert.
export const OG_IMAGE_URL = businessInfo.website + '/images/og-image.jpg?v=festvermittlung'

/**
 * Grundwerte für den Open-Graph-Block jeder Seite.
 *
 * Next.js ersetzt das `openGraph` einer Unterseite vollständig, statt es mit dem
 * des Wurzel-Layouts zu verbinden. Bis zum 01.10.2026 fehlten deshalb auf zehn
 * Unterseiten Vorschaubild, Seitenname und Sprache — auf LinkedIn geteilt
 * erschienen `/kaltakquise`, `/glossar` oder `/kontakt` ohne Bild, und
 * `/ki-transparenz` und `/referenzen` gaben sich als Startseite aus (`og:url`).
 *
 * Jede Seite setzt ihren Block deshalb als
 * `{ ...OG_GRUNDWERTE, title, description, url }` und überschreibt nur, was sie
 * selbst anders hat (Bild, `type: 'article'`).
 *
 * Das Vorschaubild trägt den KI-Hinweis im Bild selbst (siehe `layout.tsx`).
 */
export const OG_GRUNDWERTE = {
  type: 'website',
  locale: 'de_DE',
  siteName: businessInfo.name,
  images: [
    {
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
      alt: `${businessInfo.name} – Arbeitgeberakquise für Personalvermittler mit Nico Carpantier (KI-generiertes Bild)`,
    },
  ],
} satisfies NonNullable<Metadata['openGraph']>
