// Städte-Konfiguration für lokale SEO Landing Pages

/**
 * Ortswissen je Stadt für `/leistungen/[stadt]` — optional, und leer, bis es
 * belegt ist.
 *
 * Hintergrund (Search Console, 01.10.2026): Nach Tausch des Stadtnamens sind
 * 84 % des Textes der fünfzehn Vertriebs-Stadtseiten gleich, auf
 * `/kaltakquise/[stadt]` 76 % — und alle fünfzehn Kaltakquise-Stadtseiten
 * fehlen im Index. Was eine Stadtseite von den anderen vierzehn unterscheidet,
 * kann nur echtes Ortswissen sein: Branchen, für die hier tatsächlich
 * gearbeitet wird, ein reales Projekt, das Gebiet, das von hier aus bearbeitet
 * wird, Fragen, die nur hier gestellt werden.
 *
 * Deshalb ist jedes Feld optional und bleibt leer, solange es dazu nichts
 * Belegtes gibt. Allgemeiner Text mit ausgetauschtem Stadtnamen wäre genau das
 * Muster, das diese Felder beheben sollen. Der Abschnitt `OrtSection` erscheint
 * nur, wenn mindestens ein Feld gefüllt ist; `fragen` gehen zusätzlich in die
 * häufigen Fragen und das FAQPage-Markup der Seite.
 * `scripts/check-content-duplication.mjs` prüft alle Felder gegeneinander.
 */
export interface CityLokal {
  /** Abschnitt „Neukundengewinnung in <Stadt>“: was die Akquise hier anders macht. */
  neukundengewinnung?: { titel: string; absaetze: string[] }
  /** Branchen, für die wir hier tatsächlich arbeiten, je ein Satz dazu. */
  branchen?: { name: string; text: string }[]
  /**
   * Ein reales Projekt vor Ort, anonymisiert (Branche statt Name). Nur mit
   * schriftlicher Freigabe des Kunden — dieselbe Regel wie in `case-studies.ts`.
   */
  projekt?: { text: string; freigegebenAm: string }
  /** Das Gebiet, das von hier aus bearbeitet wird: Kreise, Nachbarorte. */
  einzugsgebiet?: string
  /** Fragen, die nur in dieser Stadt gestellt werden. */
  fragen?: { question: string; answer: string }[]
}

export interface City {
  slug: string
  name: string
  region: string
  regionShort: string
  coordinates: {
    latitude: number
    longitude: number
  }
  // Regionale Beschreibungen für einzigartigen Content
  regionalText: string
  businessContext: string
  // Nearby cities for internal linking
  nearbyAreas: string[]
  /** Optionaler Einstieg in Titel und H1 der regionalen Leistungsseite. */
  suchbegriff?: { titel: string; h1: string }
  lokal?: CityLokal
}

/** Vorgabe für Titel und H1, wenn eine Stadt keinen eigenen `suchbegriff` hat. */
export const STANDARD_SUCHBEGRIFF = { titel: 'Vertriebsagentur', h1: 'Arbeitgeberakquise' }

export const cities: City[] = [
  {
    slug: 'koeln',
    name: 'Köln',
    region: 'Nordrhein-Westfalen',
    regionShort: 'NRW',
    coordinates: { latitude: 50.9375, longitude: 6.9603 },
    regionalText: 'In Köln können für dieselbe IT-Fachkraft eine Agentur und die interne IT eines Medienhauses infrage kommen. Wir klären vorab, welche Art von Stelle zu Ihrem Kandidaten passt.',
    businessContext: 'im Rheinland und der Kölner Bucht',
    nearbyAreas: ['Düsseldorf', 'Bonn', 'Leverkusen'],
    // Search Console 01.09.–28.09.2026: „neukundengewinnung köln“ Ø Position
    // 17,9, „vertriebsagentur köln“ 13,1. Die Absätze stützen sich nur auf
    // Belegtes: den Sitz in Köln (`businessInfo`), „Wir telefonieren aus Köln“
    // (`getCityFAQs` in `src/lib/schemas.ts`) und die Zusage, dass der Gründer
    // Erstgespräch und Kick-off selbst führt (`/ueber-uns`). Bewusst ohne
    // Heimvorteil – dieselbe Seite sagt, am Telefon zähle nicht die Anfahrt –
    // und ohne die Marktbeschreibung von `/kaltakquise/koeln`: Die beiden
    // Familien sollen Verschiedenes sagen, auch nicht dasselbe mit anderen
    // Worten.
    //
    // TODO(Nico): Branchen, für die du in Köln tatsächlich arbeitest; ein
    // Kölner Projekt (anonymisiert, mit schriftlicher Freigabe); das
    // Einzugsgebiet, das du von Köln aus bearbeitest; ein bis zwei Fragen, die
    // Kölner Auftraggeber im Erstgespräch stellen.
    lokal: {
      neukundengewinnung: {
        titel: 'Neukundengewinnung in Köln – telefoniert und betreut von Köln aus.',
        absaetze: [
          'In Köln sprechen Sie von Anfang an mit Nico Carpantier. Er kennt die Personaldienstleistung aus rund drei Jahren eigener Arbeit in der Branche und telefoniert selbst für Sie.',
          'Sie legen fest, welche Arbeitgeber im Rheinland Sie erreichen möchten. Im Gespräch fragt Nico, für welche feste Stelle der Betrieb externe Kandidatenvorschläge prüfen würde.',
        ],
      },
    },
  },
  {
    slug: 'duesseldorf',
    name: 'Düsseldorf',
    region: 'Nordrhein-Westfalen',
    regionShort: 'NRW',
    coordinates: { latitude: 51.2277, longitude: 6.7735 },
    regionalText: 'In Düsseldorf kann die Einkaufsleitung am Hauptsitz sitzen, während die gesuchte Fachkraft in einer Filiale arbeitet. Für Ihren Termin zählt, wer den Einsatz einer Personalvermittlung freigibt.',
    businessContext: 'an der Königsallee und im Rheinland',
    nearbyAreas: ['Köln', 'Essen', 'Duisburg'],
    // TODO(Nico): Ortswissen für `lokal` (siehe `CityLokal`) – Stadt mit Impressionen,
    // deshalb zuerst: „vertriebsagentur düsseldorf“ am 10.09.2026 auf Position 4.
  },
  {
    slug: 'bonn',
    name: 'Bonn',
    region: 'Nordrhein-Westfalen',
    regionShort: 'NRW',
    coordinates: { latitude: 50.7374, longitude: 7.0982 },
    regionalText: 'Für eine Vertriebsstelle in Bonn unterscheiden wir zwischen regionalem Außendienst und einer Position mit bundesweiter Reisetätigkeit. Das begrenzt den Kreis passender Arbeitgeber schon vor der Ansprache.',
    businessContext: 'in der Bundesstadt und dem Rhein-Sieg-Kreis',
    nearbyAreas: ['Köln', 'Koblenz', 'Siegburg'],
  },
  {
    slug: 'essen',
    name: 'Essen',
    region: 'Nordrhein-Westfalen',
    regionShort: 'NRW',
    coordinates: { latitude: 51.4556, longitude: 7.0116 },
    regionalText: 'Bei Energieunternehmen in Essen sind Netzbetrieb und technische Planung häufig getrennte Aufgaben. Wir halten fest, für welchen Bereich Ihr Kandidat die passende Erfahrung mitbringt.',
    businessContext: 'im Ruhrgebiet und der Metropole Ruhr',
    nearbyAreas: ['Dortmund', 'Düsseldorf', 'Duisburg'],
  },
  {
    slug: 'dortmund',
    name: 'Dortmund',
    region: 'Nordrhein-Westfalen',
    regionShort: 'NRW',
    coordinates: { latitude: 51.5136, longitude: 7.4653 },
    regionalText: 'Bei einer Schichtleitung in der Dortmunder Logistik gehören Arbeitsort und Schichtzeiten in das Suchprofil. Ist der Standort zum Schichtbeginn erreichbar, erweitert sich die Auswahl der passenden Betriebe.',
    businessContext: 'im östlichen Ruhrgebiet und Westfalen',
    nearbyAreas: ['Essen', 'Bochum', 'Münster'],
  },
  {
    slug: 'frankfurt',
    name: 'Frankfurt',
    region: 'Hessen',
    regionShort: 'HE',
    coordinates: { latitude: 50.1109, longitude: 8.6821 },
    regionalText: 'Für die Besetzung einer Stelle in Frankfurt kann Erfahrung im Meldewesen wichtiger sein als allgemeine Kenntnisse im Bankgeschäft. Wir stimmen die fachlichen Kriterien vor der Recherche mit Ihnen ab.',
    businessContext: 'im Rhein-Main-Gebiet und der Finanzmetropole',
    nearbyAreas: ['Wiesbaden', 'Mainz', 'Darmstadt'],
    // TODO(Nico): Ortswissen für `lokal` (siehe `CityLokal`) – Stadt mit Impressionen,
    // deshalb zuerst: „vertriebsagentur frankfurt“ am 10.09.2026 auf Position 2.
  },
  {
    slug: 'muenchen',
    name: 'München',
    region: 'Bayern',
    regionShort: 'BY',
    coordinates: { latitude: 48.1351, longitude: 11.5820 },
    regionalText: 'Bei Softwarestellen in München klären wir mit Ihnen, ob Ihr Schwerpunkt auf Produktentwicklung oder auf der Einführung beim Kunden liegt. So lassen sich ganz unterschiedliche Arbeitgeber auswählen.',
    businessContext: 'in Bayern und der Hightech-Region',
    nearbyAreas: ['Augsburg', 'Nürnberg', 'Ingolstadt'],
    // TODO(Nico): Ortswissen für `lokal` (siehe `CityLokal`) – Stadt mit Impressionen,
    // deshalb zuerst: „vertriebsagentur münchen“ Ø Position 4,6 (Search Console 01.09.–28.09.2026).
  },
  {
    slug: 'hamburg',
    name: 'Hamburg',
    region: 'Hamburg',
    regionShort: 'HH',
    coordinates: { latitude: 53.5511, longitude: 9.9937 },
    regionalText: 'Für die Hamburger Logistik macht es einen Unterschied, ob ein Disponent Seefracht oder den Straßentransport betreut. Wir grenzen anhand Ihrer Kandidaten ein, welche Betriebe Sie kennenlernen möchten.',
    businessContext: 'in der Hansestadt und Norddeutschland',
    nearbyAreas: ['Bremen', 'Hannover', 'Kiel'],
    // TODO(Nico): Ortswissen für `lokal` (siehe `CityLokal`) – Stadt mit Impressionen,
    // deshalb zuerst: „akquise agentur hamburg“ Ø Position 13,1 (35 Impressionen),
    // „vertriebsagentur hamburg“ 7,0 (Search Console 01.09.–28.09.2026).
  },
  {
    slug: 'berlin',
    name: 'Berlin',
    region: 'Berlin',
    regionShort: 'BE',
    coordinates: { latitude: 52.5200, longitude: 13.4050 },
    regionalText: 'Für Berliner Softwareunternehmen kann die Arbeitssprache über die Eignung eines Profils entscheiden. Sprechen Ihre Kandidaten vor allem Englisch, berücksichtigen wir das bereits bei der Auswahl der Teams.',
    businessContext: 'in der Hauptstadt und der Startup-Szene',
    nearbyAreas: ['Potsdam', 'Leipzig', 'Dresden'],
    // TODO(Nico): Ortswissen für `lokal` (siehe `CityLokal`) – Stadt mit Impressionen,
    // deshalb zuerst: „vertriebsagentur berlin“ Ø Position 7,2 (Search Console 01.09.–28.09.2026).
  },
  {
    slug: 'stuttgart',
    name: 'Stuttgart',
    region: 'Baden-Württemberg',
    regionShort: 'BW',
    coordinates: { latitude: 48.7758, longitude: 9.1829 },
    regionalText: 'In der Region Stuttgart trennen wir Stellen in der Serienfertigung von Aufgaben im Prototypenbau. Ihre Vermittlung entscheidet, welche Betriebe zu den Erfahrungen Ihrer Fachkräfte passen.',
    businessContext: 'im Ländle und der Automobilregion',
    nearbyAreas: ['Karlsruhe', 'Mannheim', 'Heidelberg'],
  },
  {
    slug: 'hannover',
    name: 'Hannover',
    region: 'Niedersachsen',
    regionShort: 'NI',
    coordinates: { latitude: 52.3759, longitude: 9.7320 },
    regionalText: 'Im Raum Hannover fragen wir bei Vertriebspositionen nach dem Verkaufsgebiet. Ein Büro in der Stadt kann für ein regionales Team zuständig sein oder den gesamten deutschen Markt betreuen.',
    businessContext: 'in der Messestadt und Niedersachsen',
    nearbyAreas: ['Braunschweig', 'Hamburg', 'Bremen'],
  },
  {
    slug: 'leipzig',
    name: 'Leipzig',
    region: 'Sachsen',
    regionShort: 'SN',
    coordinates: { latitude: 51.3397, longitude: 12.3731 },
    regionalText: 'Bei Logistikstellen im Raum Leipzig ist der tatsächliche Standort wichtiger als die Postanschrift der Zentrale. Wir klären, an welchem Standort die neue Fachkraft arbeiten soll.',
    businessContext: 'in Mitteldeutschland und Sachsen',
    nearbyAreas: ['Dresden', 'Berlin', 'Halle'],
  },
  {
    slug: 'dresden',
    name: 'Dresden',
    region: 'Sachsen',
    regionShort: 'SN',
    coordinates: { latitude: 51.0504, longitude: 13.7373 },
    regionalText: 'Für die Mikroelektronik in Dresden grenzen wir etwa Anlagenwartung von Prozessentwicklung ab. Für beide Aufgaben kommen andere Qualifikationen und häufig andere Ansprechpartner infrage.',
    businessContext: 'im Silicon Saxony und der High-Tech-Region',
    nearbyAreas: ['Leipzig', 'Chemnitz', 'Berlin'],
  },
  {
    slug: 'nuernberg',
    name: 'Nürnberg',
    region: 'Bayern',
    regionShort: 'BY',
    coordinates: { latitude: 49.4521, longitude: 11.0767 },
    regionalText: 'In Nürnberg unterscheiden wir bei einer Servicestelle zwischen Einsätzen im Werk und Reisetätigkeit zu Kunden in ganz Franken. Das Einsatzgebiet gehört bei uns zur Terminnotiz.',
    businessContext: 'in Franken und der Metropolregion Nürnberg',
    nearbyAreas: ['München', 'Würzburg', 'Erlangen'],
    // „vertriebsoutsourcing nürnberg“ Ø Position 5,4 bei 27 Impressionen (Search Console 01.–28.09.2026).
    suchbegriff: { titel: 'Vertriebsoutsourcing', h1: 'Vertriebsoutsourcing' },
    lokal: {
      neukundengewinnung: {
        titel: 'Nach der Messe in Nürnberg – wer übernimmt den Rückruf?',
        absaetze: [
          'Ein Beispiel aus dem Maschinenbau. Auf einer Nürnberger Messe bittet ein Betrieb aus Fürth Ihre Personalvermittlung um einen Rückruf. Er sucht einen Servicetechniker in Festanstellung. Hat sich der technische Leiter schon für einen Ihrer Kandidaten interessiert, führt Ihr Personalberater das Gespräch direkt weiter.',
          'Ist bisher nur der Personalbedarf bekannt, kann Nico den vereinbarten Rückruf übernehmen. Er klärt, ob der Techniker im Werk oder bei Kunden in Franken arbeitet, wer die Stelle freigibt und welche Aufgaben Sie im Recruiting übernehmen sollen. So können Sie den Termin mit dem Entscheider vorbereiten.',
        ],
      },
      fragen: [{
        question: 'Wann hilft nach einer Nürnberger Messe Vertriebsberatung, wann Outsourcing?',
        answer: 'Wenn unklar ist, welche Messekontakte Ihr Team weiterverfolgt oder wer den Rückruf übernimmt, hilft Vertriebsberatung bei der Aufteilung. Stehen die Zuständigkeiten fest und fehlt Ihnen die Zeit für vereinbarte Rückrufe, können Sie diese auslagern. Gespräche über konkrete Kandidaten und Ihr Honorar führen Sie selbst.',
      }],
    },
  },
  {
    slug: 'bremen',
    name: 'Bremen',
    region: 'Bremen',
    regionShort: 'HB',
    coordinates: { latitude: 53.0793, longitude: 8.8017 },
    regionalText: 'In Bremen kann eine Stelle im Qualitätsmanagement Erfahrung mit Zulieferern der Luftfahrt voraussetzen. Wir nehmen die geforderten Kenntnisse auf, bevor Sie ein Profil vorschlagen.',
    businessContext: 'in der Hansestadt und Norddeutschland',
    nearbyAreas: ['Hamburg', 'Hannover', 'Oldenburg'],
  },
]

// Helper function to get city by slug
export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug)
}

// Get all city slugs for static generation
export function getAllCitySlugs(): string[] {
  return cities.map((city) => city.slug)
}

// Get city by name (for nearby areas linking)
function getCityByName(name: string): City | undefined {
  return cities.find((city) => city.name === name)
}

/**
 * Hat die Stadt Ortswissen für den Abschnitt „Vor Ort“?
 *
 * `lokal.fragen` zählen hier nicht mit: Sie stehen bei den häufigen Fragen,
 * nicht in diesem Abschnitt. Steht hier und nicht in der Komponente, weil die
 * Server-Komponente `page.tsx` entscheidet, ob der Abschnitt erscheint.
 */
export function hatOrtswissen(city: City): boolean {
  const lokal = city.lokal
  if (!lokal) return false
  return Boolean(
    lokal.neukundengewinnung || lokal.branchen?.length || lokal.projekt || lokal.einzugsgebiet
  )
}

/**
 * Bis zu `anzahl` Nachbarstädte, die eine eigene Seite haben.
 *
 * `nearbyAreas` nennt die geografischen Nachbarn, nicht die vorhandenen
 * Seiten: Frankfurt verweist auf Wiesbaden, Mainz und Darmstadt, Stuttgart auf
 * Karlsruhe, Mannheim und Heidelberg — und keine dieser sechs Städte steht in
 * `cities`. Wer nur filtert, was auflösbar ist, bekommt auf genau diesen
 * beiden Seiten **keinen einzigen** Verweis in die Umgebung, während andere
 * Seiten zwei bekommen. Die interne Verlinkung der Familie ist dann so
 * ungleich wie die Datenlage, nicht so wie die Absicht.
 *
 * Deshalb wird in drei Stufen aufgefüllt:
 *   1. die genannten Nachbarn, soweit es sie als Seite gibt,
 *   2. weitere Städte derselben Region,
 *   3. die nächstgelegenen nach Luftlinie.
 *
 * Stufe 3 ist eine Näherung über ebene Koordinaten. Für den Vergleich von
 * Entfernungen innerhalb Deutschlands reicht das; der Breitengrad geht mit dem
 * Kosinus in die Länge ein, damit Ost–West nicht überschätzt wird.
 */
export function getNearbyCities(city: City, anzahl = 3): City[] {
  const gewaehlt: City[] = []

  const aufnehmen = (kandidat: City | undefined) => {
    if (!kandidat) return
    if (kandidat.slug === city.slug) return
    if (gewaehlt.length >= anzahl) return
    if (gewaehlt.some((vorhanden) => vorhanden.slug === kandidat.slug)) return
    gewaehlt.push(kandidat)
  }

  for (const name of city.nearbyAreas) aufnehmen(getCityByName(name))

  if (gewaehlt.length < anzahl) {
    for (const kandidat of cities) {
      if (kandidat.region === city.region) aufnehmen(kandidat)
    }
  }

  if (gewaehlt.length < anzahl) {
    const entfernung = (ziel: City) => {
      const dLat = ziel.coordinates.latitude - city.coordinates.latitude
      const dLon =
        (ziel.coordinates.longitude - city.coordinates.longitude) *
        Math.cos((city.coordinates.latitude * Math.PI) / 180)
      return Math.hypot(dLat, dLon)
    }
    for (const kandidat of [...cities].sort((a, b) => entfernung(a) - entfernung(b))) {
      aufnehmen(kandidat)
    }
  }

  return gewaehlt
}
