import { businessInfo } from '@/content/local-seo'
import type { City } from '@/content/cities'
import type { CityAcquisition } from '@/content/city-acquisition'
import { homeFaqs, homeProcessSteps } from '@/content/home'
import { services } from '@/content/leistungen'
import { HOMEPAGE_VIDEO, thumbnailPath, type YouTubeVideo } from '@/lib/youtube'

/*
 * Kein Bewertungs-Markup.
 *
 * Hier standen bis zuletzt drei erfundene Kundenstimmen samt Namen, Firmen und
 * 5-Sterne-Wertungen, die als Review- und AggregateRating-Markup ausgegeben
 * wurden. Erfundene Bewertungen sind irrefuehrend im Sinne des § 5 UWG und
 * verstossen gegen die Richtlinien fuer strukturierte Daten.
 *
 * Bewertungs-Markup darf erst zurueckkehren, wenn es echte, schriftlich
 * freigegebene Kundenstimmen gibt, die auf der Seite auch sichtbar sind.
 */

// Generate city-specific FAQs - optimiert für "Vertrieb [Stadt]" Keywords
/**
 * Die häufigen Fragen der Seitenfamilie `/leistungen/[stadt]`.
 *
 * Wortgleich mit dem sichtbaren Abschnitt „Häufige Fragen“ dort — beide lesen
 * diese Funktion. Zwei Textstände zwischen Markup und Seite sind ein Verstoß,
 * den man der Seite nicht ansieht.
 *
 * Die Fragen zielen bewusst auf eine **andere Absicht** als die unter
 * `/kaltakquise/[stadt]`: Dort geht es um die Zulässigkeit des Anrufs und den
 * Markt vor Ort, hier um die Entscheidung, den Vertrieb überhaupt abzugeben —
 * was übergeben wird, was es kostet, was am Ende bleibt.
 *
 * Neu geschrieben am 15.09.2026. Die frühere Fassung stand im Widerspruch zum
 * Rest der Website und zu den eigenen Textregeln:
 *
 * - „oft schon in der ersten Woche“ gegen „innerhalb von 10–14 Tagen … oft in
 *   der zweiten Woche“ in `src/content/home.ts`. Dieselbe Zusage in zwei Fassungen,
 *   die aggressivere auf fünfzehn Seiten.
 * - „maßgeschneiderte Vertriebsstrategien“ und „liefern schnelle Ergebnisse“ —
 *   beides führt `docs/seitentexte.md` § 9.1 und § 1 ausdrücklich als das auf,
 *   was nicht geschrieben wird.
 * - „Pay-per-Lead bis zu monatlichen Vertriebspaketen“ gegen die drei Modelle
 *   in `src/content/pricing.ts`, die anders heißen.
 * - „über 3 Jahre Vertriebserfahrung“ — eine Zahl ohne zweite Quelle im
 *   Projekt.
 */
function getCityFAQs(city: City) {
  const vorlage = [
    {
      question: `Was übernimmt Nico für meine Personalvermittlung in ${city.name}?`,
      answer: `Nico wählt mit Ihnen passende Arbeitgeber aus, ruft die Entscheider an und vereinbart bei Interesse einen Termin. Sie verhandeln das Honorar und stellen die Kandidaten vor.`,
    },
    {
      question: `Wie läuft die Zusammenarbeit in ${city.name} an?`,
      answer: `Im Erstgespräch besprechen wir Ihre Spezialisierung und die Region. Beim zweiten Gespräch legen wir die Kriterien für einen Termin und die Firmen fest, die von der Ansprache ausgeschlossen sind. Die ersten Anrufe beginnen üblicherweise innerhalb von 10 bis 14 Tagen nach dem Kick-off.`,
    },
    {
      question: `Was kostet eine Vertriebsagentur in ${city.name}?`,
      answer: `Das hängt von der Zahl der erreichbaren Arbeitgeber, den gesuchten Berufen und der gewünschten Terminzahl ab. Im Erstgespräch besprechen wir, ob sich ein Pilotprojekt, eine laufende Zusammenarbeit oder die Abrechnung pro qualifiziertem Termin für Sie eignet.`,
    },
    {
      question: `Welche Arbeitgeber kommen in ${city.name} infrage?`,
      answer: `${city.regionalText}`,
    },
    {
      question: `Was bleibt bei uns, wenn die Zusammenarbeit endet?`,
      answer: `Das hängt von der vertraglichen Vereinbarung ab. Was mit Anrufliste, Gesprächsnotizen und Gesprächsgerüst nach dem Ende der Zusammenarbeit geschieht, klären wir deshalb im Erstgespräch und halten es im Vertrag fest.`,
    },
    {
      question: `Arbeiten Sie vor Ort in ${city.name}?`,
      answer: `Nico Carpantier ruft selbst aus Köln an. Sie können auch Arbeitgeber ${city.businessContext} ansprechen lassen, wenn Ihre Personalvermittlung ihren Sitz in einer anderen Region hat.`,
    },
  ]

  // Fragen, die nur in dieser Stadt gestellt werden (`lokal.fragen` in
  // `cities.ts`), stehen hinter der Vorlage — sichtbar und im Markup.
  return [...vorlage, ...(city.lokal?.fragen ?? [])]
}

// Generate FAQPage Schema for city pages
export function generateCityFAQSchema(city: City) {
  const faqs = getCityFAQs(city)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// Export FAQs for use in component
export { getCityFAQs }

// Blog Post Schema (Article)
export function generateBlogPostSchema(post: {
  title: string
  description: string
  slug: string
  author: string
  publishedAt: string
  updatedAt: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: post.author,
      url: 'https://carpantier-consulting.de/ueber-uns',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Carpantier Consulting',
      logo: {
        '@type': 'ImageObject',
        url: 'https://carpantier-consulting.de/logo/Logo%20-%20Weiß.png',
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://carpantier-consulting.de/blog/${post.slug}`,
    },
    url: `https://carpantier-consulting.de/blog/${post.slug}`,
    ...(post.image && {
      image: {
        '@type': 'ImageObject',
        url: `https://carpantier-consulting.de${post.image}`,
      },
    }),
  }
}

// Blog Post FAQ Schema for Featured Snippets
export function generateBlogFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  if (!faqs || faqs.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// Breadcrumb Schema
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// HowTo Schema for Method/Process Section
/**
 * HowTo zum Abschnitt „Der Prozess“ auf der Startseite.
 *
 * Die Schritte kommen aus `src/content/home.ts` und sind damit
 * zwangsläufig dieselben, die der Abschnitt anzeigt. Strukturierte Daten
 * müssen den sichtbaren Inhalt wiedergeben — vorher standen hier drei
 * Schritte mit eigenen Texten, während die Seite vier andere zeigte.
 */
export function generateHowToSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'In vier Schritten zum Arbeitgebertermin für Ihre Personalvermittlung',
    description:
      'So vereinbart Nico Carpantier Gespräche mit Entscheidern, die fest einstellen und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchten.',
    step: homeProcessSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: `${step.phase} · ${step.effort}. ${step.description}`,
      url: `${businessInfo.website}/#schritt-${index + 1}`,
    })),
  }
}

/**
 * FAQPage der Startseite.
 *
 * Quelle ist `homeFaqs` — dieselbe Liste, die der FAQ-Abschnitt rendert. Der
 * erläuternde Hinweis (`note`) bleibt bewusst draußen: Er steht auf der Seite
 * unter der Antwort, gehört aber nicht zur Antwort selbst.
 */
export function generateHomepageFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/** Startseite und Videoübersicht verwenden dieselben Angaben wie die Abspieler. */
export function generateVideoSchema(video: YouTubeVideo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: `${businessInfo.website}${thumbnailPath(video.id)}`,
    uploadDate: video.published,
    duration: `PT${Math.floor(video.durationSeconds / 60)}M${video.durationSeconds % 60}S`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    publisher: {
      '@type': 'Organization',
      name: businessInfo.name,
      url: businessInfo.website,
    },
  }
}

export function generateHomepageVideoSchema() {
  return generateVideoSchema(HOMEPAGE_VIDEO)
}

/**
 * FAQ der Seiten unter `/kaltakquise/[stadt]`.
 *
 * Bewusst nicht `getCityFAQs` wiederverwendet: Jene Fragen drehen sich um
 * Vertriebsoutsourcing als Ganzes und gehören zu `/leistungen/[stadt]`. Zwei
 * Seitenfamilien mit identischem FAQ-Block wären derselbe Text unter zwei
 * Adressen -- genau die Dopplung, die den Blog in die Nichtindexierung geführt
 * hat. Diese Fragen behandeln ausschließlich die Telefonakquise: Zulässigkeit,
 * Ablauf, Erreichbarkeit vor Ort.
 */
export function getKaltakquiseFAQs(city: City, acquisition: CityAcquisition) {
  return [
    {
      question: `Ist Kaltakquise per Telefon in ${city.name} erlaubt?`,
      answer: `Für Werbeanrufe bei Unternehmen ist nach § 7 Abs. 2 Nr. 1 UWG mindestens eine mutmaßliche Einwilligung erforderlich. Konkrete Umstände müssen vor dem Anruf dafür sprechen, dass der Arbeitgeber gerade an diesem Angebot und der telefonischen Ansprache interessiert ist. Eine offene Stelle allein genügt dafür nicht. Widersprüche respektieren wir.`,
    },
    {
      question: `Welche Unternehmen rufen Sie in ${city.name} an?`,
      answer: `${acquisition.zielgruppenText} Die Zielgruppe wird vor Projektbeginn gemeinsam festgelegt und nicht aus einem gekauften Adressbestand gezogen.`,
    },
    {
      question: `Wie sieht der Markt in ${city.name} aus?`,
      answer: `${acquisition.marktText} Die Leitbranchen vor Ort sind ${acquisition.leitbranchen.join(', ')}.`,
    },
    {
      question: `Wann sind Entscheider in ${city.name} am besten erreichbar?`,
      answer: `Nach unserer Erfahrung ist der Zeitraum zwischen 9 und 11 Uhr branchenübergreifend häufig gut geeignet. Das ist ein Erfahrungswert und keine statistisch belegte Regel. Wann jemand ans Telefon geht, hängt an der Rolle und am Betrieb, nicht an der Stadt.`,
    },
    {
      question: `Rufen Sie in ${city.name} vor Ort an oder aus der Ferne?`,
      answer: `Nico ruft die Arbeitgeber in ${city.name} aus Köln an und übermittelt seine tatsächliche Rufnummer. Sie besprechen mit ihm vorab, wie er Ihre Personalvermittlung vorstellt und welche Betriebe er auslassen soll.`,
    },
    {
      question: `Wie viele Termine sind in ${city.name} realistisch?`,
      answer: `Entscheidend ist, wie viele passende Betriebe Personal suchen und Kandidatenvorschläge prüfen würden. Im Pilotprojekt vereinbaren wir ein Kontingent von 10 bis 15 qualifizierten Terminen. Manche Gespräche finden erst nach dem Projektmonat statt. Die Zahl der daraus entstehenden Vermittlungsaufträge bleibt offen.`,
    },
  ]
}

/** FAQPage-Schema für die Seiten unter `/kaltakquise/[stadt]`. */
export function generateKaltakquiseFAQSchema(city: City, acquisition: CityAcquisition) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: getKaltakquiseFAQs(city, acquisition).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Die vier Leistungen als `ItemList` von `Service`-Einträgen.
 *
 * Wortgleich mit dem sichtbaren Abschnitt „Was wir übernehmen“ auf
 * `/leistungen` — beide lesen `services` aus `src/content/leistungen.ts`.
 * Strukturierte Daten müssen den sichtbaren Inhalt wiedergeben; zwei
 * Textstände wären ein Verstoß, den man der Seite nicht ansieht.
 *
 * Bewusst ohne `offers`: Beträge sind nicht freigegeben, und ein `Offer` ohne
 * `price` ist gegenüber Google wertlos. Die Preismodelle liefert
 * `generateOfferSchema` in `src/content/pricing.ts`, sobald es Zahlen gibt.
 */
export function generateServicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Akquise für die Personalvermittlung',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        serviceType: 'Telefonakquise für Festvermittlung',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Carpantier Consulting',
          url: 'https://carpantier-consulting.de',
        },
      },
    })),
  }
}
