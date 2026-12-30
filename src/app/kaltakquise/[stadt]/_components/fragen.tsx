import type { City } from '@/content/cities'
import type { CityAcquisition } from '@/content/city-acquisition'
import { getKaltakquiseFAQs } from '@/lib/schemas'
import type { FragenInhalt } from '@/components/seite/FragenSection'

/**
 * Bewusst **keine** Klebe-Bühne, obwohl die Startseite ihre neun Fragen auf
 * eine stellt. Zwei Gründe, beide inhaltlich:
 *
 * 1. Wer hier ankommt, kommt aus der Suche mit **einer** Frage. Eine Liste zum
 *    Nachschlagen findet man, eine Bühne muss man durchscrollen — der
 *    Designleitfaden § 5.2 nennt genau diesen Fall.
 * 2. Einige Antworten geben den Ortstext wieder, den der Abschnitt
 *    „Der Markt vor Ort“ oben bereits sichtbar zeigt. Eingeklappt ist diese
 *    Überschneidung harmlos: Wer die Frage öffnet, hat sie gestellt. Offen auf
 *    einer Bühne wäre sie derselbe Absatz ein zweites Mal, nur langsamer.
 *
 * Die Fragen kommen aus `getKaltakquiseFAQs` in `src/lib/schemas.ts` — aus
 * derselben Quelle wie das FAQPage-Markup der Seite. Zwei Textstände zwischen
 * sichtbarem Inhalt und Markup sind ein Verstoß, den man der Seite nicht
 * ansieht (Baukasten § 8.3).
 */
export function fragen(city: City, acquisition: CityAcquisition): FragenInhalt {
  return {
    title: <>Fragen zur Arbeitgeberakquise in {city.name}</>,
    lead: 'Die Vermittlung in Festanstellung kann auch ein Teil Ihres Geschäfts sein. Wir vereinbaren nur dafür Termine. Zeitarbeit (Arbeitnehmerüberlassung) und die Vermittlung von Freelancern schließen wir aus.',
    faqs: getKaltakquiseFAQs(city, acquisition),
  }
}
