import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Youtube } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE } from '@/lib/open-graph'
import { generateVideoSchema } from '@/lib/schemas'
import { getVideos, YOUTUBE_CHANNEL_URL } from '@/lib/youtube'
import VideoCard from './_components/VideoCard'

const PAGE_URL = `${businessInfo.website}/wissen/videos`
const TITLE = 'Videos zu B2B-Vertrieb und Kaltakquise'
const DESCRIPTION =
  'Wie beginnen Sie ein Akquisegespräch? Wann lohnt sich eine eigene Stelle im Vertrieb? Nico Carpantier erklärt die Telefonakquise im B2B an Beispielen.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
  },
  alternates: { canonical: PAGE_URL },
}

export default function VideosPage() {
  const videos = getVideos()

  return (
    <PageWrapper>
      {videos.map((video) => (
        <script
          key={video.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateVideoSchema(video)) }}
        />
      ))}

      <section className="pt-24 pb-10 md:pt-36 md:pb-16">
        <div className="container-custom">
          <Breadcrumbs
            items={[{ label: 'Wissen', href: '/wissen' }, { label: 'Videos' }]}
            className="mb-8"
          />
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold leading-[1.15] text-foreground md:text-5xl lg:text-6xl">
              Videos zur <span className="text-primary">B2B-Telefonakquise</span>
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Wie eröffnen Sie ein Gespräch? Woran liegt es, wenn aus vielen Anrufen kaum Termine
              entstehen? Nico Carpantier zeigt Beispiele aus dem Vertrieb.
              YouTube lädt erst, wenn Sie dem Abspielen eines Videos zustimmen.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Videos" className="pb-16 md:pb-24">
        <div className="container-custom grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} priority={index === 0} />
          ))}
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-custom grid grid-cols-1 gap-4 md:grid-cols-2">
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-white p-6 transition-colors hover:border-primary/50"
          >
            <span>
              <span className="block font-semibold text-foreground">Zum YouTube-Kanal</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Videos von Nico Carpantier
              </span>
            </span>
            <Youtube className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          </a>

          <Link
            href="/blog"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-white p-6 transition-colors hover:border-primary/50"
          >
            <span>
              <span className="block font-semibold text-foreground">Lieber lesen?</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Fachbeiträge zur Akquise im Blog
              </span>
            </span>
            <BookOpen className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-custom">
          <div className="rounded-2xl border border-border bg-gray-50 p-8 text-center md:p-12">
            <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">
              Wen möchten Sie erreichen?
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              In {GESPRAECHSDAUER} Minuten klären wir, welche Unternehmen für Sie interessant sind
              und wann sich ein Termin mit Ihrem Vertrieb lohnt.
            </p>
            <Link href="/kontakt" className="btn-primary inline-flex items-center gap-2">
              Erstgespräch vereinbaren
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
