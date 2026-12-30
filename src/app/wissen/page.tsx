import { Metadata } from 'next'
import AbschlussScene from './_components/AbschlussScene'
import BegriffeSection from './_components/BegriffeSection'
import BeitraegeSection from './_components/BeitraegeSection'
import HaltungScene from './_components/HaltungScene'
import VideosSection from './_components/VideosSection'
import WissenIntro from './_components/WissenIntro'
import { WISSEN_SECTIONS } from './_components/sections'
import SectionRail from '@/components/seite/SectionRail'
import { getBlogPostPreviews } from '@/lib/blog'
import { glossarBegriffe } from '@/content/glossar'
import { getVideos } from '@/lib/youtube'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import styles from './_components/wissen.module.css'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const PAGE_URL = `${businessInfo.website}/wissen`

export const metadata: Metadata = {
  title: 'Akquisewissen für Personalvermittler',
  description:
    'So gewinnen Personalvermittler Arbeitgeber für Festanstellungen. Praxisbeispiele, Videos und ein Glossar für die telefonische Akquise.',
  openGraph: {
    ...OG_GRUNDWERTE,
    title: 'Akquisewissen für Personalvermittler',
    description:
      'So gewinnen Personalvermittler Arbeitgeber für Festanstellungen. Praxisbeispiele, Videos und ein Glossar für die telefonische Akquise.',
    url: PAGE_URL,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

/**
 * Einstieg in alle Inhalte: Beiträge, Videos und Begriffe.
 *
 * Die Seite bündelt nur — sie zieht nichts um. Blog und Glossar behalten ihre
 * Adressen `/blog` und `/glossar`, weil beide seit Langem indexiert sind. Ein
 * Umzug nach `/wissen/…` würde die Platzierungen dieser Seiten aufgeben, ohne
 * dass etwas gewonnen wäre.
 *
 * Aufgebaut als Familien-Einstieg (Designleitfaden § 9.1): sechs Abschnitte. Der Wegweiser —
 * die Beitragsliste — steht weit oben, weil eine Übersicht nicht gelesen,
 * sondern benutzt wird.
 *
 * Die Reihenfolge folgt der Frage, mit der jemand hier ankommt: Was gibt es
 * (Beiträge, Videos, Begriffe) — warum soll ich dem glauben (Haltung) — und
 * dann der Abschluss.
 *
 */
export default function WissenPage() {
  const videos = getVideos(3)
  const posts = getBlogPostPreviews()

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Wissen', url: PAGE_URL },
  ])

  return (
    <div className={styles.page}>
      {/* Brotkrumen, wie sie im Einstieg auch sichtbar stehen. Weiteres
          Markup gibt es hier bewusst nicht: Die Beiträge tragen ihr eigenes
          auf `/blog/[slug]`, das Glossar sein `DefinedTermSet` auf `/glossar`
          und die Videos ihr `VideoObject` auf `/wissen/videos`. Eine zweite
          Auszeichnung derselben Inhalte an dieser Stelle wäre eine Dopplung
          ohne Gewinn. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <WissenIntro beitraege={posts.length} begriffe={glossarBegriffe.length} />
      <BeitraegeSection posts={posts} />
      <VideosSection videos={videos} />
      <BegriffeSection />
      <HaltungScene />
      <AbschlussScene />
      <SectionRail sections={WISSEN_SECTIONS} />
    </div>
  )
}
