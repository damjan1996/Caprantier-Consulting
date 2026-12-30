import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { City } from '@/content/cities'
import type { TerminInhalt } from '@/components/seite/TerminScene'

/** Die Phasen entsprechen dem Ablauf auf der Startseite. */
const ERSTE_WOCHEN = [
  {
    when: 'Woche 1',
    what: 'Berufe und Einzugsgebiet',
    detail: 'Sie nennen uns die Profile, die Sie vermitteln, und die Arbeitgeber, mit denen Sie bereits sprechen.',
  },
  {
    when: 'Woche 1–2',
    what: 'Arbeitgeber und Ansprechpartner',
    detail: 'Wir recherchieren Stellen und Entscheider. Sie geben die Firmenliste und die telefonische Ansprache frei.',
  },
  {
    when: 'Ab Woche 2',
    what: 'Anruf und Terminvereinbarung',
    detail: 'Wir fragen, ob die Stelle noch offen ist und der Entscheider Ihre Vorschläge prüfen würde. Zum Termin erhalten Sie die Gesprächsnotiz.',
  },
]

/** Inhalt der Abschluss-Bühne; gerendert von `@/components/seite/TerminScene`. */
export function termin(city: City): TerminInhalt {
  return {
    title: <>Wen vermitteln Sie in {city.name}?</>,
    text: <>Nennen Sie uns ein typisches Stellenprofil. In {GESPRAECHSDAUER} Minuten besprechen wir, welche Arbeitgeber dazu passen und wie weit wir die Suche ins Umland ausdehnen sollten.</>,
    planHead: 'So starten wir nach Ihrer Zusage',
    items: ERSTE_WOCHEN,
    planNote: 'Bei sehr speziellen Profilen kann die Recherche länger dauern.',
  }
}
