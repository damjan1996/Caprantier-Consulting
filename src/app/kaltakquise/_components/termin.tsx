import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { TerminInhalt } from '@/components/seite/TerminScene'

const GESPRAECHSFRAGEN = [
  {
    when: 'Erstens',
    what: 'Welche Berufe vermitteln Sie?',
    detail: 'Ein typisches Profil genügt. Uns interessiert, welche Aufgaben und Branchen Ihre Kandidaten kennen.',
  },
  {
    when: 'Zweitens',
    what: 'Wie weit reicht Ihr Suchgebiet?',
    detail: 'Sie nennen uns die Orte, an denen Ihre Kandidaten arbeiten möchten, und mögliche Pendelstrecken.',
  },
  {
    when: 'Drittens',
    what: 'Welche Firmen kennen Sie schon?',
    detail: 'Wir halten fest, welche Arbeitgeber wegen bestehender Kontakte für die Akquise ausscheiden.',
  },
]

/** Inhalt der Abschluss-Bühne; gerendert von `@/components/seite/TerminScene`. */
export const TERMIN: TerminInhalt = {
  title: 'Welche Arbeitgeber möchten Sie erreichen?',
  text: `In ${GESPRAECHSDAUER} Minuten besprechen wir, wie wir für Sie passende Arbeitgeber finden. Das geht auch, wenn die Vermittlung in Festanstellung nur ein Teil Ihres Geschäfts ist.`,
  planHead: 'Drei Fragen für das Erstgespräch',
  items: GESPRAECHSFRAGEN,
  planNote: 'Wir vereinbaren ausschließlich Termine für Festanstellungen. Zeitarbeit (Arbeitnehmerüberlassung) und die Vermittlung von Freelancern sind ausgeschlossen.',
}
