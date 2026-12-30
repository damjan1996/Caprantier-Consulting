import { GESPRAECHSDAUER } from '@/content/erstgespraech'
/**
 * Redaktioneller Inhalt der Leistungsseite.
 *
 * Die vier Leistungen stehen hier und nicht in der Komponente, weil dieselben
 * Angaben als `Service`-Markup ausgeliefert werden (siehe
 * `generateServicesSchema` in `src/lib/schemas.ts`). Zwei getrennte Textstände
 * laufen beim ersten Umformulieren auseinander, und der Verstoß fällt
 * niemandem auf, der die Seite ansieht.
 *
 * Die Preismodelle stehen bewusst **nicht** hier, sondern weiterhin in
 * `src/content/pricing.ts` — dort hängen die Freigabe-Logik und die Prüfung in
 * `scripts/check-pricing.mjs` daran.
 */

interface ServiceEntry {
  /** Kurzform für die Reihenfolge-Marke in der Karte, etwa „Schritt 1". */
  step: string
  title: string
  /** Ein Satz, der die Leistung in der Sprache des Kunden beschreibt. */
  description: string
  /** Was konkret dazugehört. Vier Punkte, nicht mehr. */
  features: string[]
}

/** Von der gemeinsamen Auswahl der Arbeitgeber bis zur Übergabe des Termins. */
export const services: ServiceEntry[] = [
  {
    step: 'Schritt 1',
    title: 'Arbeitgeber auswählen',
    description:
      'Welche Stellen können Sie besetzen? Wir suchen Unternehmen, deren offene Stellen zu Ihren Kandidaten und Ihrem Einzugsgebiet passen.',
    features: [
      'Berufsprofile, Branchen und Standorte mit Ihnen festlegen',
      'Aktuelle Stellenanzeigen für Festanstellungen prüfen',
      'Bestandskunden und weitere Firmen auf Ihrer Sperrliste ausschließen',
      'Liste der Zielunternehmen von Ihnen freigeben lassen',
    ],
  },
  {
    step: 'Schritt 2',
    title: 'Entscheider anrufen',
    description:
      'Wir recherchieren, wer über die Zusammenarbeit mit einer Personalvermittlung entscheidet. Diese Person sprechen wir in Ihrem Namen auf die offene Stelle an.',
    features: [
      'Ansprache vor dem ersten Anruf mit Ihnen abstimmen',
      'Zuständigkeit für die Stelle klären',
      'Nach dem aktuellen Stand der Suche fragen',
      'Ihre Spezialisierung anhand der Stelle erklären',
    ],
  },
  {
    step: 'Schritt 3',
    title: 'Interesse prüfen',
    description:
      'Der Entscheider sucht Personal in Festanstellung. Er ist offen für Ihre Kandidatenvorschläge und dafür, Ihnen den gesamten Recruiting-Prozess anzuvertrauen.',
    features: [
      'Welche Position ist noch offen?',
      'Welche Erfahrung muss ein Kandidat mitbringen?',
      'Wann soll die Stelle besetzt sein?',
      'Welche Aufgaben sollen Sie bis zur Einstellung übernehmen?',
    ],
  },
  {
    step: 'Schritt 4',
    title: 'Termin übergeben',
    description:
      'Mit dem Kalendereintrag erhalten Sie die Kontaktdaten und eine Gesprächsnotiz. So können Sie im Termin direkt an die Fragen des Arbeitgebers anknüpfen.',
    features: [
      'Einladung aus Ihrem Kalender',
      'Notiz zu Stelle, Anforderungen und offenen Fragen im CRM oder per E-Mail',
      'Wiedervorlagen mit Datum und Gesprächsanlass',
      'Regelmäßiger Bericht zu Anrufen und Terminen nach Absprache',
    ],
  },
]

/** Was im Erstgespräch geklärt wird — die drei Punkte des Abschlusses. */
interface AgendaEntry {
  when: string
  what: string
  detail: string
}

export const erstgespraechAgenda: AgendaEntry[] = [
  {
    when: 'Minute 1–5',
    what: 'Ihre Spezialisierung',
    detail: 'Welche Positionen besetzen Sie in Festanstellung und wo suchen Sie neue Arbeitgeber?',
  },
  {
    when: `Minute 5–${GESPRAECHSDAUER - 5}`,
    what: 'Ihre Zielunternehmen',
    detail: 'Welche Arbeitgeber kommen infrage? Welche Firmen betreuen Sie bereits?',
  },
  {
    when: `Minute ${GESPRAECHSDAUER - 5}–${GESPRAECHSDAUER}`,
    what: 'Modell und Kosten',
    detail: 'Wir schätzen den Aufwand und besprechen, ob sich ein Pilot, laufende Akquise oder die Abrechnung je Termin für Sie eignet.',
  },
]
