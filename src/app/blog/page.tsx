import { Metadata } from 'next'
import PageWrapper from '@/components/ui/PageWrapper'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { getBlogPostPreviews, getAllCategories, getAllBlogSlugs } from '@/lib/blog'
import BlogGrid from './_components/BlogGrid'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

const description = `${getAllBlogSlugs().length} Beiträge zu Arbeitgeberakquise und B2B-Vertrieb. Mit Fragen für das erste Telefonat, Beispielen für Einwände und einer Vorlage für Personalvermittler.`

export const metadata: Metadata = {
  title: 'Blog zur Arbeitgeberakquise',
  description,
  openGraph: {
    ...OG_GRUNDWERTE,
    title: 'Blog zur Arbeitgeberakquise | Carpantier Consulting',
    description,
    url: 'https://carpantier-consulting.de/blog',
  },
  alternates: {
    canonical: 'https://carpantier-consulting.de/blog',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function BlogPage() {
  const categories = getAllCategories()
  const posts = getBlogPostPreviews()

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="container-custom">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumbs items={[{ label: 'Wissen', href: '/wissen' }, { label: 'Blog' }]} />
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4">
              Blog
            </span>
            <h1 className="text-[clamp(1.6rem,7.7vw,1.875rem)] md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-[1.15] hyphens-auto">
              Arbeitgeberakquise für{' '}
              <span className="text-primary">
                Personalvermittler
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Wie finden Sie Arbeitgeber, die aktuell suchen und Ihre Kandidatenvorschläge
              prüfen würden? Lesen Sie den Leitfaden für die Festvermittlung und weitere
              Fachbeiträge zur Telefonakquise und zum B2B-Vertrieb.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Blog Grid */}
      <BlogGrid posts={posts} categories={categories} />
    </PageWrapper>
  )
}
