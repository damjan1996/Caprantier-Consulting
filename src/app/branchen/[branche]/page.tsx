import Link from '@/components/ui/IntentLink'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, CheckCircle, MapPin, Target } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import SectionCard from '@/components/ui/SectionCard'
import DecorativeParticles from '@/components/ui/DecorativeParticles'
import { getIndustryBySlug, getAllIndustrySlugs, type IndustryPage } from '@/content/industries'
import { getCityBySlug } from '@/content/cities'
import { getBlogPostBySlug } from '@/lib/blog'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema, generateBlogFAQSchema } from '@/lib/schemas'
/*
 * Direkt eingebunden, nicht über `dynamic()` in einer Suspense-Grenze: So stand
 * der Abschluss bis zum 01.10.2026 als gestreamtes `<div hidden>` hinter der
 * Fußzeile und kam erst per JavaScript an seinen Platz (Baukasten § 2.2).
 */
import CTA from './_components/CTA'

interface Props {
  params: Promise<{ branche: string }>
}

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((branche) => ({ branche }))
}

/**
 * JSON-LD der Branchenseite.
 *
 * Bewusst `Service` mit `audience` statt eines zweiten `LocalBusiness`:
 * Die Organisation ist bereits über `@id` im Layout ausgezeichnet, und ein
 * zweiter Datensatz mit denselben NAP-Angaben würde die Konsistenz gefährden,
 * die Abschnitt 3 des Auftrags "Sichtbarkeit" ausdrücklich schützt.
 */
function generateIndustryJsonLd(industry: IndustryPage) {
  const url = `${businessInfo.website}/branchen/${industry.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    serviceType: 'Telefonische Arbeitgeberakquise für die Festvermittlung',
    name: industry.headline,
    description: industry.metaDescription,
    url,
    provider: {
      '@type': 'Organization',
      '@id': `${businessInfo.website}/#organization`,
      name: businessInfo.name,
      url: businessInfo.website,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Deutschland',
    },
    audience: {
      '@type': 'BusinessAudience',
      name: 'Personalvermittler für Festanstellungen',
    },
  }
}

export default async function BranchePage({ params }: Props) {
  const { branche } = await params
  const industry = getIndustryBySlug(branche)

  if (!industry) {
    notFound()
  }

  const isIT = industry.slug === 'it-systemhaeuser'
  const serviceSchema = generateIndustryJsonLd(industry)
  const faqSchema = generateBlogFAQSchema(industry.faqs)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Fachbereiche', url: `${businessInfo.website}/branchen` },
    { name: industry.shortTitle, url: `${businessInfo.website}/branchen/${industry.slug}` },
  ])

  const beitraege = industry.relatedPosts
    .map((slug) => getBlogPostBySlug(slug))
    .filter((post) => post !== undefined)

  const staedte = industry.relatedCities
    .map((slug) => getCityBySlug(slug))
    .filter((city) => city !== undefined)

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="pt-24 pb-10 md:pt-36 md:pb-16 relative">
        <DecorativeParticles preset="minimal" />
        <div className="container-custom">
          <div className="max-w-3xl">
            <Breadcrumbs
              items={[{ label: 'Fachbereiche', href: '/branchen' }, { label: industry.shortTitle }]}
              className="mb-6"
            />
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary mb-6">
              <Target className="h-4 w-4 mr-2 text-primary" />
              {industry.kicker}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-[1.15]">
              {industry.headline}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">{industry.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-8">
              <Link href="/kontakt" className="btn-primary inline-flex items-center justify-center gap-2">
                Erstgespräch vereinbaren
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href={isIT ? '/branchen/personaldienstleister' : '/leistungen'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-white text-foreground transition-colors hover:bg-muted"
              >
                {isIT ? 'Ablauf der Arbeitgeberakquise' : 'Leistungen im Überblick'}
              </Link>
            </div>
            {isIT ? (
              <aside className="mt-8 border-l-2 border-primary/30 pl-4 text-sm leading-relaxed text-muted-foreground">
                Sie suchen Unterstützung im IT-Vertrieb? Für die Akquise rund um SaaS,
                KI-Dienstleistungen und Automatisierung besuchen Sie{' '}
                <a
                  className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
                  href="https://ki-vertriebler.de/"
                >
                  ki-vertriebler.de
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>.
              </aside>
            ) : (
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                <Link href="/ueber-uns" className="font-medium text-primary hover:underline">
                  {businessInfo.owner.name}
                </Link>{' '}
                führt die Anrufe persönlich. Er bringt rund drei Jahre Erfahrung in der
                Personaldienstleistung mit.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Ausgangslage */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-[1.15]">
              {industry.contextTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {industry.painPoints.map((punkt) => (
              <div key={punkt.title}>
                <SectionCard className="h-full">
                  <h3 className="text-lg font-semibold text-foreground mb-3">{punkt.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{punkt.text}</p>
                </SectionCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vorgehen */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-[1.15]">
              {industry.approachTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {industry.approach.map((schritt, index) => (
              <div key={schritt.title}>
                <div className="flex gap-4 h-full p-6 rounded-2xl border border-border bg-white">
                  <div className="h-9 w-9 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{schritt.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{schritt.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifizierung */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-[1.15]">
              {industry.qualificationTitle}
            </h2>
            <ul className="space-y-3">
              {industry.qualification.map((frage) => (
                <li key={frage} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{frage}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-8">{industry.handover}</p>
            <Link
              href="/terminvereinbarung"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-primary hover:underline mt-2"
            >
              Mehr zur Terminvereinbarung
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-[1.15]">
              Häufige Fragen
            </h2>
            <div className="space-y-4">
              {industry.faqs.map((faq) => (
                <div key={faq.question} className="p-5 rounded-xl border border-border bg-white">
                  <h3 className="text-base font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vertiefung und regionale Verlinkung */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-5">Zum Weiterlesen</h2>
              <div className="space-y-3">
                <Link
                  href="/referenzen"
                  className="group block p-5 rounded-xl border border-border bg-white transition-colors hover:bg-muted hover:border-primary/30"
                >
                  <span className="text-xs text-primary font-medium">Aus der Zusammenarbeit</span>
                  <h3 className="text-base font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                    Referenzen von Jungwild und Juke Talents
                  </h3>
                </Link>
                {!isIT && (
                  <Link
                    href="/branchen/it-systemhaeuser"
                    className="group block p-5 rounded-xl border border-border bg-white transition-colors hover:bg-muted hover:border-primary/30"
                  >
                    <span className="text-xs text-primary font-medium">Beispiel aus der IT-Festvermittlung</span>
                    <h3 className="text-base font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                      Systemhäuser als Arbeitgeber ansprechen
                    </h3>
                  </Link>
                )}
                {beitraege.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block p-5 rounded-xl border border-border bg-white transition-colors hover:bg-muted hover:border-primary/30"
                  >
                    <span className="text-xs text-primary font-medium">{post.category}</span>
                    <h3 className="text-base font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {post.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-5">Arbeitgeber nach Region</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Wie wir Arbeitgeber in Ihrer Region auswählen, zeigen die Beispiele aus diesen Städten.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {staedte.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/kaltakquise/${city.slug}`}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-white transition-colors hover:bg-muted hover:border-primary/30"
                  >
                    <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      Akquise in {city.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 text-sm text-primary">
                <Link href="/kaltakquise" className="inline-flex min-h-11 items-center gap-2 hover:underline">
                  Alle Regionen
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/branchen" className="inline-flex min-h-11 items-center gap-2 hover:underline">
                  Weitere Fachbereiche
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </PageWrapper>
  )
}
