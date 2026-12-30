/**
 * Preismodelle für `/leistungen`.
 *
 * Ausgangslage (AP-6 des Auftrags "Sichtbarkeit", 10.09.2026): Auf
 * `/leistungen` stand kein Preis. Gleichzeitig nennt der einzige indexierte
 * Blogbeitrag mit Preisbezug im Google-Snippet bereits eine Spanne, und der
 * wichtigste Kölner Wettbewerber gewinnt die Stadt unter anderem mit einem
 * sichtbaren Einstiegspreis. Die Marke beziffert den Markt also -- nur nicht
 * dort, wo verkauft wird.
 *
 * ## Warum hier keine Zahlen stehen
 *
 * Welcher Preis aufgerufen wird, ist eine Geschäftsentscheidung von Nico und
 * keine technische. Deshalb ist `preis` in jedem Modell absichtlich `null`.
 * Das Umlegen von `PREISE_FREIGEGEBEN` allein veröffentlicht **nichts** --
 * es müssen zusätzlich echte Beträge eingetragen werden. Diese Trennung ist
 * beabsichtigt: Ein Flag, das versehentlich umgelegt wird, darf keine
 * erfundenen Zahlen live schalten (Abschnitt 3.5 des Auftrags).
 *
 * ## Entscheidungsgrundlage für Nico
 *
 * Marktband laut Googles eigener KI-Übersicht: 2.000-8.000 EUR/Monat oder
 * rund 300 EUR pro qualifiziertem Termin. PATT nennt öffentlich ab 2.000
 * EUR/Monat, SharkByte gewinnt Köln unter anderem mit einem sichtbaren
 * "40-Stunden-Pilot 2.000 EUR", Erst-Kontakt startet bei "wenigen hundert
 * Euro". Details in `docs/aufgaben-nico.md`, Punkt 5.
 *
 * ## Freigabe
 *
 * 1. Beträge in `priceModels` eintragen (`preis`, `preisHinweis`).
 * 2. `PREISE_FREIGEGEBEN` auf `true` setzen.
 * 3. `pnpm verify` -- `scripts/check-pricing.mjs` prüft, dass kein Modell
 *    freigegeben ist, dem der Betrag fehlt.
 */

/**
 * ## Was verkauft wird
 *
 * **Verkauft werden Termine, nicht Akquisestunden.** Bis zum 16.09.2026
 * beschrieben Pilotprojekt und laufende Akquise hier ein Kontingent an
 * Akquisestunden -- das ist das im Markt übliche Modell (siehe den Beitrag zu
 * den Kosten), aber nicht das, womit diese Agentur nach aussen geht.
 *
 * Der Unterschied ist keine Formulierung: Beim Stundenmodell trägt der
 * Auftraggeber das Ergebnisrisiko, beim Terminmodell der Dienstleister. Wer
 * die Texte hier ändert, muss diese Richtung beibehalten.
 *
 * **Stundenkontingente gibt es nicht.** Verkauft wird eine ergebnisorientierte
 * Dienstleistung, kein Stundenmodell. Die
 * frühere Alternative „je nach Angebot ein fester Stundenumfang“ ist aus der
 * `eignung` der laufenden Akquise gestrichen. Der erste Satz nennt immer die
 * Terminzahl.
 */

/**
 * Steuert, ob Beträge öffentlich sichtbar sind.
 *
 * `false`: Die Modelle werden erklärt, Beträge bleiben aus und es entsteht
 * kein `Offer`-Markup. Das ist der Auslieferungsstand bis zur Freigabe.
 */
export const PREISE_FREIGEGEBEN = false

interface PriceModel {
  key: string
  name: string
  /** Ein Satz: Für wen ist dieses Modell gedacht. */
  eignung: string
  /** Betrag in Euro. `null`, solange keine Entscheidung getroffen ist. */
  preis: number | null
  /** Bezugsgröße des Betrags, etwa "einmalig" oder "pro Monat". */
  einheit: string
  /** Zusatz unter dem Betrag, etwa "zzgl. USt.". Nur mit Betrag sichtbar. */
  preisHinweis?: string
  /** Was enthalten ist. */
  leistungen: string[]
  /** Was dieses Modell bewusst nicht leistet. */
  grenze: string
  hervorgehoben?: boolean
}

export const priceModels: PriceModel[] = [
  {
    key: 'pilot',
    name: 'Pilotprojekt',
    eignung:
      'Testen Sie für einen Beruf oder eine Region, wie Arbeitgeber auf Ihre Personalvermittlung reagieren.',
    preis: null,
    einheit: 'einmalig',
    leistungen: [
      'Auswahl der Arbeitgeber und Ausschluss Ihrer Bestandskunden',
      'Listenaufbau aus öffentlich zugänglichen Anlässen',
      'Gesprächsgerüst, Qualifizierungsfragen, Terminkriterien',
      '10–15 qualifizierte Termine im Projektmonat',
      'Reporting in dem Rhythmus, den Sie wünschen',
      'Auftragsverarbeitungsvertrag nach Art. 28 DSGVO',
    ],
    grenze:
      'Manche vereinbarten Termine finden erst nach dem Projektmonat statt. Bewerten Sie den Test deshalb auch danach, wie viele Arbeitgeber tatsächlich Kandidatenvorschläge anfordern.',
  },
  {
    key: 'retainer',
    name: 'Laufende Akquise',
    eignung:
      'Für Personalvermittler, die jeden Monat mit neuen Arbeitgebern über offene Stellen sprechen möchten.',
    preis: null,
    einheit: 'pro Monat',
    leistungen: [
      'Feste Terminzahl pro Monat, schriftlich vereinbart',
      'Laufende Pflege von Liste, Einstieg und Einwandbehandlung',
      'Qualifizierte Termine direkt in Ihren Kalender',
      'Wiedervorlagen mit Datum und Anlass',
      'Regelmäßiger Abgleich, im Umfang mit Ihnen abgestimmt',
      'Reporting nach Absprache',
    ],
    grenze:
      'Planen Sie Zeit für die Gespräche und das Nachfassen ein. Ein Arbeitgeber mit einer offenen Stelle möchte oft zeitnah erste Profile sehen.',
    hervorgehoben: true,
  },
  {
    key: 'pro-termin',
    name: 'Pro qualifiziertem Termin',
    eignung:
      'Für Auftraggeber, die maximale Kostenklarheit wollen. Abgerechnet wird je Termin, der die vorher schriftlich festgelegten Kriterien erfüllt.',
    preis: null,
    einheit: 'pro Termin',
    leistungen: [
      'Schriftliche Definition des qualifizierten Termins vor Projektbeginn',
      'Entscheidungsbefugnis, konkrete Festanstellung und Interesse an Vorschlägen',
      'Nachbesserung, wenn ein Termin die Kriterien nicht erfüllt',
      'Abrechnung nach stattgefundenen, nicht nach vereinbarten Terminen',
    ],
    grenze:
      'Ein Termin ist noch kein Vermittlungsauftrag. Wir legen vorab gemeinsam fest, welchen Bedarf der Arbeitgeber bestätigen muss.',
  },
]

/** Beträge sind nur sichtbar, wenn sie freigegeben **und** eingetragen sind. */
export function istPreisSichtbar(modell: PriceModel): boolean {
  return PREISE_FREIGEGEBEN && typeof modell.preis === 'number'
}

/** Formatiert einen Betrag für die Anzeige, etwa "2.000 €". */
export function formatPreis(betrag: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(betrag)
}

/**
 * `Offer`-Markup für die freigegebenen Modelle.
 *
 * Gibt `null` zurück, solange kein Betrag freigegeben ist. Ein `Offer` ohne
 * `price` ist gegenüber Google wertlos und gegenüber dem Leser irreführend --
 * beides will Abschnitt 3 des Auftrags ausdrücklich vermeiden.
 */
export function generateOfferSchema(basisUrl: string) {
  const freigegeben = priceModels.filter(istPreisSichtbar)
  if (freigegeben.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Preismodelle für Arbeitgeberakquise',
    url: `${basisUrl}/leistungen`,
    itemListElement: freigegeben.map((modell) => ({
      '@type': 'Offer',
      name: modell.name,
      description: modell.eignung,
      price: modell.preis,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Service',
        name: `${modell.name} – B2B-Telefonakquise und Terminvereinbarung`,
      },
    })),
  }
}
