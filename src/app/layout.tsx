import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/consent/CookieBanner'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from '@/components/consent/storage'
import { Providers } from '@/components/providers/Providers'
import { ClientSideComponents } from '@/components/layout/ClientComponents'
import { cities } from '@/content/cities'
import { businessInfo } from '@/content/local-seo'
import { OG_GRUNDWERTE, OG_IMAGE_URL } from '@/lib/open-graph'
import { inlineImage } from '@/lib/inline-image'

const sans = localFont({
  src: './fonts/dm-sans.woff2',
  variable: '--font-dm',
  weight: '100 1000',
  display: 'optional',
  adjustFontFallback: false,
})

/*
 * Hier stand eine Liste mit 50 `keywords`, und jede Unterseite brachte ihre
 * eigene mit. Google wertet das Feld seit 2009 nicht aus; Bing nennt eine
 * überladene Keyword-Angabe ausdrücklich als Spam-Signal — und für jeden
 * Wettbewerber lag die Suchwortstrategie der Seite im Quelltext offen. Seit
 * dem 01.10.2026 gibt es das Feld auf keiner Seite mehr. Welche Seite welchen
 * Suchbegriff trägt, steht in docs/sichtbarkeit/SEO-ANALYSE-2026-10.md.
 */

export const metadata: Metadata = {
  metadataBase: new URL('https://carpantier-consulting.de'),
  // Die Vorlage haengt den Firmennamen an jeden Seitentitel an. Seitentitel
  // duerfen ihn deshalb nicht selbst mitbringen, sonst steht er doppelt im
  // Browser-Tab und in den Suchergebnissen.
  //
  // Der Titel der Startseite nennt Köln, aber nicht wortgleich „Vertriebsagentur
  // Köln“: Den Begriff trägt `/leistungen/koeln`. „Vertriebsagentur aus Köln“
  // steht nur hier — `/kontakt` und `/ueber-uns` trugen ihn bis zum 01.10.2026
  // ebenfalls. Seiten mit demselben Titelbegriff konkurrieren miteinander statt
  // mit dem Wettbewerb. Höchstens 65 Zeichen samt Firmenname (`check-seo.mjs`).
  title: {
    default: 'Akquise für Personalvermittler | Carpantier Consulting',
    template: '%s | Carpantier Consulting',
  },
  description:
    'Nico Carpantier vereinbart Termine mit Arbeitgebern, die fest einstellen und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen.',
  authors: [{ name: businessInfo.owner.name, url: 'https://carpantier-consulting.de' }],
  creator: 'Carpantier Consulting',
  publisher: 'Carpantier Consulting',
  category: 'Business Services',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    ...OG_GRUNDWERTE,
    url: 'https://carpantier-consulting.de',
    title: 'Akquise für Personalvermittler | Carpantier Consulting',
    description:
      'Nico Carpantier vereinbart Termine mit Arbeitgebern, die fest einstellen und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen.',
  },
  // Bewusst ohne `title` und `description`: Jede Unterseite ohne eigenen
  // twitter-Block erbte sonst Titel und Beschreibung der Startseite. Ohne sie
  // greift X auf `og:title` und `og:description` der jeweiligen Seite zurück.
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE_URL],
    creator: '@carpantier',
  },
  alternates: {
    canonical: 'https://carpantier-consulting.de',
    languages: {
      'de-DE': 'https://carpantier-consulting.de',
    },
  },
  verification: {
    google: 'google657f39b03f350aac',
  },
  // Wie das JSON-LD unten: Ort und Koordinaten nur aus `businessInfo`, damit eine
  // Korrektur der Geo-Daten nicht an einer zweiten Stelle vergessen wird.
  other: {
    'geo.region': `${businessInfo.address.countryCode}-${businessInfo.address.regionCode}`,
    'geo.placename': businessInfo.address.city,
    'geo.position': `${businessInfo.geo.latitude};${businessInfo.geo.longitude}`,
    ICBM: `${businessInfo.geo.latitude}, ${businessInfo.geo.longitude}`,
  },
}

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://carpantier-consulting.de/#organization',
      name: businessInfo.name,
      alternateName: 'Carpantier Consulting – Vertriebsagentur für Personalvermittler',
      description:
        businessInfo.description,
      url: 'https://carpantier-consulting.de',
      logo: {
        '@type': 'ImageObject',
        url: 'https://carpantier-consulting.de/logo/Logo%20-%20Schwarz.png',
        width: 512,
        height: 512,
      },
      // Nur Bilder, die ihre KI-Herkunft selbst mitbringen: og-image.jpg trägt
      // den Hinweis im Bild, das Logo ist keine Aufnahme. Ein unbeschriftetes
      // KI-Porträt hier würde in Rich Results als Foto des Unternehmens
      // erscheinen, ohne dass der Hinweis mitgeliefert wird (Art. 50 KI-VO).
      image: [
        OG_IMAGE_URL,
        'https://carpantier-consulting.de/logo/Logo%20-%20Schwarz.png',
      ],
      // NAP-Daten ausschliesslich aus `businessInfo`. Abweichende Schreibweisen
      // an mehreren Stellen schwaechen jedes lokale Signal, und im JSON-LD
      // faellt der Unterschied niemandem auf, der die Seite ansieht.
      telephone: businessInfo.phoneInternational,
      email: businessInfo.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address.street,
        addressLocality: businessInfo.address.city,
        postalCode: businessInfo.address.postalCode,
        addressRegion: businessInfo.address.region,
        addressCountry: businessInfo.address.countryCode,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: businessInfo.geo.latitude,
        longitude: businessInfo.geo.longitude,
      },
      areaServed: [
        { '@type': 'Country', name: 'Deutschland' },
        ...cities.map(({ name }) => ({ '@type': 'City', name })),
      ],
      // Bewusst kein aggregateRating: Die frueher hier gesetzten 5,0 Sterne aus
      // 12 Bewertungen waren frei erfunden. Erfundene Bewertungsdaten sind eine
      // irrefuehrende geschaeftliche Handlung (§ 5 UWG) und verstossen zugleich
      // gegen die Richtlinien fuer strukturierte Daten. Google wertet
      // aggregateRating bei LocalBusiness ohnehin nur fuer Seiten aus, die
      // Bewertungen ueber andere Unternehmen sammeln.
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      sameAs: [
        businessInfo.social.linkedin,
        businessInfo.social.youtube,
        businessInfo.social.instagram,
        businessInfo.social.tiktok,
      ],
      founder: {
        '@type': 'Person',
        name: businessInfo.owner.name,
        jobTitle: businessInfo.owner.title,
        knowsAbout: ['Personalvermittlung in Festanstellung', 'Arbeitgeberakquise', 'B2B-Telefonakquise'],
        sameAs: [
          businessInfo.social.linkedinPerson,
          businessInfo.social.youtube,
          businessInfo.social.tiktok,
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://carpantier-consulting.de/#website',
      url: 'https://carpantier-consulting.de',
      name: businessInfo.name,
      description: businessInfo.shortDescription,
      publisher: {
        '@id': 'https://carpantier-consulting.de/#organization',
      },
      inLanguage: 'de-DE',
    },
    {
      '@type': 'Service',
      '@id': 'https://carpantier-consulting.de/#service',
      serviceType: 'B2B Telefonakquise',
      name: 'B2B Leadgenerierung & Terminvereinbarung',
      description:
        'Professionelle Kaltakquise und Leadgenerierung für B2B-Unternehmen. Wir vereinbaren qualifizierte Termine mit Entscheidern.',
      provider: {
        '@id': 'https://carpantier-consulting.de/#organization',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Deutschland',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'B2B-Akquise',
        itemListElement: [
          { '@type': 'Service', name: 'Vertrieb auslagern', url: businessInfo.website + '/leistungen' },
          { '@type': 'Service', name: 'Telefonakquise', url: businessInfo.website + '/kaltakquise' },
          { '@id': businessInfo.website + '/terminvereinbarung#service', '@type': 'Service', name: 'B2B-Terminvereinbarung', url: businessInfo.website + '/terminvereinbarung' },
        ],
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        {/* Der Hinweis ist im ersten HTML enthalten. Nur die Sichtbarkeit vor
            der Hydrierung wird hier festgelegt. Die Dienste bleiben gesperrt. */}
        <style id="initial-consent">{`
          [data-consent-pending] { display: none }
          body:has([data-consent-pending]) { padding-bottom: 0 !important; --booking-display: flex !important }
        `}</style>
        <script dangerouslySetInnerHTML={{ __html: `
          (function () {
            try {
              var saved = JSON.parse(localStorage.getItem(${JSON.stringify(COOKIE_CONSENT_KEY)}) || 'null');
              if (saved?.version === ${JSON.stringify(COOKIE_CONSENT_VERSION)} && saved.consent?.necessary === true) return;
            } catch {}
            document.getElementById('initial-consent').sheet.disabled = true;
          })();
        ` }} />
        {/* Google Analytics mit Consent Mode v2 - DSGVO-konform */}
        {/* Consent-Defaults setzen — rein lokal, kein Netzwerk-Request */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              // Consent Mode v2: Standardmäßig alles verweigert (DSGVO-konform)
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        {/*
          gtag.js selbst wird NICHT hier geladen. Der Request an googletagmanager.com
          würde die IP-Adresse des Besuchers vor jeder Einwilligung an Google übertragen
          (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Das Laden und Konfigurieren
          übernimmt TrackingScripts erst nach erteilter Analyse-Einwilligung
          (Google Consent Mode "basic").
        */}

        {/*
          Bewusst keine Verbindungshinweise auf Fremdhosts.

          Hier standen dns-prefetch-Angaben für Calendly. Der Browser löst die
          Namen dann schon beim Seitenaufruf auf — also bevor der Besucher der
          Einbindung zugestimmt hat. Das widerspricht der Zusage in der
          Datenschutzerklärung, dass bis zur Zustimmung keine Verbindung zu
          Calendly aufgebaut wird.

          Schriften brauchen ohnehin keinen Hinweis: next/font liefert die Schriften
          beim Build lokal aus.
        */}

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Favicon - SVG für moderne Browser, PNG als Fallback */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          rel="icon"
          type="image/png"
          href="/logo/Logo%20-%20Schwarz.png"
          media="(prefers-color-scheme: light)"
        />
        <link
          rel="icon"
          type="image/png"
          href="/logo/Logo%20-%20Wei%C3%9F.png"
          media="(prefers-color-scheme: dark)"
        />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo/Logo%20-%20Schwarz.png" />

        {/* Theme Color */}
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />

        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Carpantier" />

      </head>
      <body className={`${sans.variable} font-sans antialiased`}>
        <Providers>
          <a className="skip-content" href="#inhalt">Zum Inhalt</a>
          <CookieBanner />
          <Header logo={inlineImage('src/assets/previews/brand.png')} />
          {/*
            Bewusst kein `src/app/loading.tsx`. Bis zum 01.10.2026 lag dort ein
            Lade-Kreisel, und Next.js legt um jede Seite unter einer solchen Datei
            eine Suspense-Grenze. Selbst die statisch erzeugten Seiten lieferten
            dadurch in <main> nur „Wird geladen…“; der eigentliche Inhalt samt h1
            stand als `<div hidden>` hinter der Fußzeile und wurde erst per
            JavaScript an seinen Platz geschoben. Google rendert das, GPTBot,
            ClaudeBot und PerplexityBot nicht — und Textauszieher wie Readability
            verwerfen `hidden` ganz. `scripts/check-ssr.mjs` prüft deshalb, dass
            der Inhalt in <main> steht.
          */}
          <main id="inhalt" tabIndex={-1}>{children}</main>
          <Footer />
          {/* Client-side Components (Chat Widget + Tracking) */}
          <ClientSideComponents />
        </Providers>
      </body>
    </html>
  )
}
