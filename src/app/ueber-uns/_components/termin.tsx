import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { TerminInhalt } from '@/components/seite/TerminScene'

const MITNAHME = [
  {
    when: 'Arbeitgeber',
    what: 'Wen ich anrufen würde',
    detail: 'Wir grenzen die Suche nach Beruf, Branche und Region ein.',
  },
  {
    when: 'Ansprache',
    what: 'Wie ich das Gespräch eröffne',
    detail: 'Wir besprechen, wie ich Ihre Spezialisierung am Telefon vorstelle.',
  },
  {
    when: 'Kosten',
    what: 'Womit Sie rechnen können',
    detail: 'Ich nenne Ihnen einen Kostenrahmen für die Akquise in Ihrem Markt.',
  },
]

/** Inhalt der Abschluss-Bühne; gerendert von `@/components/seite/TerminScene`. */
export const TERMIN: TerminInhalt = {
  title: 'Erzählen Sie mir von einer Stelle, die Sie gut besetzen können.',
  text: `In ${GESPRAECHSDAUER} Minuten klären wir, welche Arbeitgeber dazu passen und wie ich sie für Sie ansprechen würde.`,
  planHead: 'Unser Erstgespräch',
  items: MITNAHME,
  planNote: 'Sie brauchen dafür weder Lebensläufe noch eine Firmenliste.',
}
