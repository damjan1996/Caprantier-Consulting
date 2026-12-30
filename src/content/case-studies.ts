// Nico hat die Nennung beider Referenzen freigegeben. Nur für Jungwild
// gilt die Freigabe auch für die Zahl der vereinbarten Termine.
type Referenz = {
  name: string
  src: string
  href: string
  istBeispiel: boolean
} & (
  | { freigabe: 'Name', ergebnis?: never }
  | {
      freigabe: 'Name und Terminzahl'
      ergebnis: { anzahl: string, zeitraum: string }
    }
)

export const referenzen = {
  jungwild: {
    name: 'Jungwild',
    src: 'jungwild.svg',
    href: 'https://jungwild.io',
    istBeispiel: false,
    freigabe: 'Name und Terminzahl',
    ergebnis: { anzahl: 'Über 50', zeitraum: 'in zwei Monaten' },
  },
  jukeTalents: {
    name: 'Juke Talents',
    src: 'juke-talents.svg',
    href: 'https://juke-talents.de',
    istBeispiel: false,
    freigabe: 'Name',
  },
} satisfies Record<string, Referenz>

// Die Seite und die Sitemap verwenden dieselbe Entscheidung.
export function enthaeltBeispiele(): boolean {
  return Object.values(referenzen).some(referenz => referenz.istBeispiel)
}
