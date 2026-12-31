import { Metadata } from 'next'
import Link from '@/components/ui/IntentLink'
import { BookOpen, ArrowRight, Scale } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import AiContentNotice from '@/components/ui/AiContentNotice'
import { glossarBegriffe, glossarKategorien } from '@/content/glossar'
import { getBlogPostBySlug } from '@/lib/blog'
import { OG_GRUNDWERTE } from '@/lib/open-graph'

/**
 * Datum der letzten redaktionellen Prüfung der Begriffserklärungen.
 * Bei inhaltlichen Änderungen mitpflegen — der KI-Hinweis zeigt es an.
 */
const LAST_REVIEWED = '2026-08-21'

export const metadata: Metadata = {
  title: 'Vertriebsglossar für Personalvermittler',
  description:
    'Was ist ein qualifizierter Arbeitgebertermin? Begriffe aus Akquise und Festvermittlung mit Beispielen, Erklärungen und weiterführenden Artikeln.',
  openGraph: {
    ...OG_GRUNDWERTE,
    title: 'Vertriebsglossar für Personalvermittler',
    description:
      'Alle wichtigen Akquise und Festvermittlung verständlich erklärt. Von Kaltakquise über BANT bis SDR.',
    url: 'https://carpantier-consulting.de/glossar',
  },
  alternates: {
    canonical: 'https://carpantier-consulting.de/glossar',
  },
}

/*
 * Begriffe und Kategorien liegen seit dem 15.09.2026 in
 * `src/content/glossar.ts`: Dieselben Texte erscheinen hier, im
 * `DefinedTermSet`-Markup und in der Kurzliste auf `/wissen`.
 */
const glossaryTerms = glossarBegriffe
const categories = glossarKategorien

/**
 * Der Titel des verlinkten Beitrags ist der Verweistext. Ein Verweis auf einen
 * Beitrag, den es nicht gibt, bricht den Build — so ist bis zum 01.10.2026 ein
 * Verweis auf eine umgeleitete Adresse stehen geblieben.
 */
function beitragZu(blogLink: string) {
  const beitrag = getBlogPostBySlug(blogLink.replace(/^\/blog\//, ''))
  if (!beitrag) throw new Error(`Glossar: ${blogLink} ist kein vorhandener Beitrag.`)
  return beitrag
}

// Generate DefinedTermSet Schema
function generateGlossarySchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'B2B Vertrieb Glossar',
    description: 'Glossar mit wichtigen Begriffen aus dem B2B-Vertrieb und der Kundenakquise',
    url: 'https://carpantier-consulting.de/glossar',
    hasDefinedTerm: glossaryTerms.map((item) => ({
      '@type': 'DefinedTerm',
      name: item.term,
      description: item.fullDescription,
      url: `https://carpantier-consulting.de/glossar#${item.id}`,
    })),
  }
}

export default function GlossarPage() {
  const glossarySchema = generateGlossarySchema()

  return (
    <PageWrapper>
      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(glossarySchema) }}
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="container-custom">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumbs items={[{ label: 'Wissen', href: '/wissen' }, { label: 'Glossar' }]} />
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-foreground mb-6">
              <BookOpen className="h-4 w-4 text-primary" />
              Vertrieb Glossar
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-[1.15]">
              B2B-Vertriebsbegriffe{' '}
              <span className="text-primary">
                einfach erklärt
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Begriffe für die Gespräche mit Arbeitgebern und die Auswertung Ihrer Vermittlungsaufträge. Fachbeiträge und Videos dazu stehen im{' '}
              <Link href="/wissen" className="text-primary hover:underline">
                Wissensbereich
              </Link>
              .
            </p>
          </div>

          {/* Transparenzhinweis nach Art. 50 Abs. 4 KI-VO */}
          <div className="max-w-3xl mx-auto mt-8">
            <AiContentNotice
              subject="Die Begriffserklärungen auf dieser Seite"
              reviewedOn={LAST_REVIEWED}
            />
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="pb-8">
        <div className="container-custom">
          <div>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <a
                  key={category}
                  href={`#${category.toLowerCase()}`}
                  className="inline-flex min-h-11 items-center px-4 py-2 rounded-full text-sm font-medium bg-muted text-muted-foreground border border-border transition-all hover:bg-muted hover:text-foreground hover:border-primary/30"
                >
                  {category}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Glossary Terms */}
      <section className="section-padding pt-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {categories.map((category) => (
              <div key={category}>
                <div id={category.toLowerCase()} className="mb-12">
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="h-8 w-1 bg-primary rounded-full" />
                    {category}
                  </h2>
                  <div className="space-y-4">
                    {glossaryTerms
                      .filter((term) => term.category === category)
                      .map((item) => (
                        <div
                          key={item.id}
                          id={item.id}
                          className="group p-6 rounded-2xl border border-border bg-white hover:bg-muted hover:border-primary/30 transition-all"
                        >
                          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {item.term}
                          </h3>
                          <p className="text-primary text-sm font-medium mb-3">
                            {item.shortDescription}
                          </p>
                          <p className="text-muted-foreground leading-relaxed mb-4">
                            {item.fullDescription}
                          </p>
                          <div className="flex flex-wrap items-center gap-4">
                            {item.relatedTerms && item.relatedTerms.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                <span className="text-xs text-muted-foreground">Verwandte Begriffe:</span>
                                {item.relatedTerms.map((related) => (
                                  <span
                                    key={related}
                                    className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                                  >
                                    {related}
                                  </span>
                                ))}
                              </div>
                            )}
                            {(item.blogLink || item.leistung) && (
                              <div className="flex flex-col items-start gap-1 sm:ml-auto sm:items-end">
                                {item.blogLink && (
                                  <Link
                                    href={item.blogLink}
                                    className="inline-flex min-h-11 items-center gap-1 text-sm text-primary hover:underline"
                                  >
                                    Beitrag: {beitragZu(item.blogLink).title}
                                    <ArrowRight className="h-3 w-3 shrink-0" />
                                  </Link>
                                )}
                                {item.leistung && (
                                  <Link
                                    href={item.leistung.href}
                                    className="inline-flex min-h-11 items-center gap-1 text-sm text-primary hover:underline"
                                  >
                                    {item.leistung.label}
                                    <ArrowRight className="h-3 w-3 shrink-0" />
                                  </Link>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rechtlicher Hinweis: Einzelne Einträge geben Rechtsnormen wieder
          (z. B. § 7 UWG). Die Wiedergabe ist keine Rechtsdienstleistung im
          Sinne des § 2 RDG — der Hinweis stellt das ausdrücklich klar. */}
      <section className="pb-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/60 p-4 text-sm text-muted-foreground">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-medium text-foreground">Kein Rechtsrat:</strong> Einzelne
                Erklärungen geben Rechtsvorschriften in vereinfachter Form wieder. Sie dienen der
                allgemeinen Information, ersetzen keine Rechtsberatung im Einzelfall und stellen
                keine Rechtsdienstleistung dar. Für Ihren konkreten Fall wenden Sie sich bitte an
                eine Rechtsanwältin oder einen Rechtsanwalt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="p-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                Sie möchten neue Arbeitgeber gewinnen?
              </h2>
              <p className="text-muted-foreground mb-6">
                Nico bespricht mit Ihnen, welche Unternehmen zu den von Ihnen vermittelten Fachkräften passen.
              </p>
              <Link
                href="/kontakt"
                className="btn-primary inline-flex items-center gap-2"
              >
                Kostenlos beraten lassen
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
