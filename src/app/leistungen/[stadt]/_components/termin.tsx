import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { City } from '@/content/cities'
import type { TerminInhalt } from '@/components/seite/TerminScene'

const GEKLAERT = [
  {
    when: 'Die Region',
    what: 'Wo Ihre Kandidaten arbeiten möchten',
    detail: 'Wir grenzen den Umkreis ein und besprechen, welche Stellen Sie dort besetzen können.',
  },
  {
    when: 'Die Arbeitgeber',
    what: 'Wen wir für Sie anrufen',
    detail: 'Wir legen fest, welche Unternehmen infrage kommen und welche Sie bereits betreuen.',
  },
  {
    when: 'Die Zusammenarbeit',
    what: 'Wie viele Termine zu Ihrem Team passen',
    detail: 'Wir besprechen Ihre Kapazität, die Übergabe der Termine und den Kostenrahmen.',
  },
]

export function termin(city: City): TerminInhalt {
  return {
    title: `Wen möchten Sie in ${city.name} erreichen?`,
    text: 'Wir vereinbaren Termine für die Vermittlung in Festanstellung, auch wenn sie nur ein Teil Ihres Geschäfts ist. Zeitarbeit (Arbeitnehmerüberlassung) und die Vermittlung von Freelancern schließen wir aus.',
    planHead: `Was wir in ${GESPRAECHSDAUER} Minuten besprechen`,
    items: GEKLAERT,
    planNote: 'Nennen Sie uns gern eine Stelle, die Sie zuletzt besetzt haben.',
  }
}
