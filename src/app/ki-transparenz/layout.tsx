import { Metadata } from 'next'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

export const metadata: Metadata = {
  title: 'KI-Transparenz',
  description:
    'Wo Carpantier Consulting KI für Bilder, Texte und Videostimmen nutzt, wie wir die Inhalte kennzeichnen und wer Ihre Anfragen beantwortet.',
  robots: {
    index: true,
    follow: true,
  },
  /* Ohne eigenes `openGraph` erbte die Seite das der Startseite: Geteilt zeigte
     sie deren Titel, Beschreibung und Adresse (`og:url` = Startseite). */
  openGraph: {
    ...OG_GRUNDWERTE,
    title: 'KI-Transparenz | Carpantier Consulting',
    description:
      'Wo auf carpantier-consulting.de künstliche Intelligenz eingesetzt wird: KI-generierte Bilder und KI-gestützte Texte, nach Art. 50 KI-VO.',
    url: 'https://carpantier-consulting.de/ki-transparenz',
  },
  alternates: {
    canonical: 'https://carpantier-consulting.de/ki-transparenz',
  },
}

export default function KiTransparenzLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
