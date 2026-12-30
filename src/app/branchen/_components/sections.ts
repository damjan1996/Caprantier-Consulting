import type { RailSection } from '@/components/seite/SectionRail'

/**
 * Die Abschnitte der Branchenübersicht für die Fortschrittsleiste.
 *
 * Wer hier einen Eintrag ergänzt, muss dieselbe `id` am zugehörigen
 * `<section>` setzen — die Leiste überspringt still, was sie im Dokument
 * nicht findet.
 */
export const BRANCHEN_SECTIONS: RailSection[] = [
  { id: 'einstieg', label: 'Einstieg' },
  { id: 'zuschnitt', label: 'Fachbereiche' },
  { id: 'unterschied', label: 'Beispiele' },
  { id: 'branchen', label: 'Akquise' },
  { id: 'termin', label: 'Termin' },
]
