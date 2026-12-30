import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { TerminInhalt } from '@/components/seite/TerminScene'

const BRAUCHT = [
  {
    when: 'Beruf',
    what: 'Welche Stellen besetzen Sie?',
    detail: 'Nennen Sie eine Position, für die Sie regelmäßig Fachkräfte vermitteln.',
  },
  {
    when: 'Region',
    what: 'Wo suchen Sie neue Arbeitgeber?',
    detail: 'Ein Ort, ein Umkreis oder eine Region hilft uns bei der ersten Einschätzung.',
  },
  {
    when: 'Kapazität',
    what: 'Wie viel Zeit haben Sie für Termine?',
    detail: 'Denken Sie auch an die Zeit, die Sie für die Nachbereitung der Gespräche brauchen.',
  },
]

/** Inhalt der Abschluss-Bühne; gerendert von `@/components/seite/TerminScene`. */
export const TERMIN: TerminInhalt = {
  title: 'Besprechen Sie Ihre Arbeitgeberakquise direkt mit Nico.',
  text: `Nehmen Sie sich ${GESPRAECHSDAUER} Minuten Zeit. An einer konkreten Stelle klären Sie gemeinsam, welche Arbeitgeber für Ihre Personalvermittlung infrage kommen.`,
  planHead: 'Drei Fragen für das Gespräch',
  items: BRAUCHT,
  planNote: 'Sie müssen keine Unterlagen vorbereiten.',
}
