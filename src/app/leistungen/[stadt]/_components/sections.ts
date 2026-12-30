import type { RailSection } from '@/components/seite/SectionRail'

/**
 * Die Abschnitte der Vertriebs-Stadtseiten für die Fortschrittsleiste.
 *
 * Die Seite filtert „Vor Ort“ vor dem Rendern, wenn Ortswissen fehlt.
 */
export const STADT_SECTIONS: RailSection[] = [
  { id: 'einstieg', label: 'Einstieg' },
  { id: 'uebergabe', label: 'Übergabe' },
  { id: 'vor-ort', label: 'Vor Ort' },
  { id: 'region', label: 'Region' },
  { id: 'aufwand', label: 'Kalkulation' },
  { id: 'fragen', label: 'Fragen' },
  { id: 'termin', label: 'Termin' },
]
