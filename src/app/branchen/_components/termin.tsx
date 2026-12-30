import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import type { TerminInhalt } from '@/components/seite/TerminScene'

export const TERMIN: TerminInhalt = {
  title: 'Mit welchem Beruf möchten Sie starten?',
  text: `In ${GESPRAECHSDAUER} Minuten grenzen wir gemeinsam ein, für welche Stellen und in welcher Region wir Arbeitgeber für Sie ansprechen können.`,
  planHead: 'Drei Fragen für unser Erstgespräch',
  items: [
    {
      when: 'Beruf',
      what: 'Welche Position besetzen Sie besonders gut?',
      detail: 'Ein typisches Stellenprofil aus Ihrer Vermittlung genügt als Beispiel.',
    },
    {
      when: 'Region',
      what: 'Wo können Ihre Kandidaten arbeiten?',
      detail: 'Denken Sie auch an Pendelwege und die gewünschte Zeit vor Ort.',
    },
    {
      when: 'Arbeitgeber',
      what: 'Welche Unternehmen möchten Sie erreichen?',
      detail: 'Wir berücksichtigen, welche Arbeitgeber Sie bereits betreuen.',
    },
  ],
  planNote: 'Für das Erstgespräch brauchen Sie keine persönlichen Daten Ihrer Kandidaten.',
}
