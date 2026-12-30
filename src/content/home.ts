import { GESPRAECHSDAUER } from '@/content/erstgespraech'
/**
 * Redaktioneller Inhalt der Startseite.
 *
 * Die Fragen und die Prozessschritte stehen hier und nicht in der jeweiligen
 * Komponente, weil `src/lib/schemas.ts` dieselben Texte als FAQPage- und
 * HowTo-Markup ausliefert. Google verlangt, dass strukturierte Daten den
 * sichtbaren Inhalt der Seite wiedergeben — zwei getrennte Textstände laufen
 * beim ersten Umformulieren auseinander, und der Verstoß fällt niemandem auf,
 * der die Seite ansieht.
 */

interface HomeFaq {
  question: string
  answer: string
  /** Kleine Auszeichnung über der Frage, etwa für einen neuen Abschnitt. */
  tag?: string
  /** Einordnung unter der Antwort. Kein Bestandteil des FAQ-Markups. */
  note?: string
}

/**
 * Die Antwort zur Rechtslage gibt die Einordnung wieder, die im
 * Wissensbereich ausführlich belegt ist (`/blog/kaltakquise-rechtliche-grundlagen`
 * und `/blog/b2b-kaltakquise-leitfaden`). Der Hinweis darunter ist Pflicht:
 * Die Darstellung ist eine allgemeine Einordnung und keine Rechtsberatung.
 */
export const homeFaqs: HomeFaq[] = [
  {
    question: 'Wann gilt ein Arbeitgebertermin als qualifiziert?',
    answer:
      'Der Entscheider sucht Personal in Festanstellung. Er ist offen für Ihre Kandidatenvorschläge und dafür, Ihnen den gesamten Recruiting-Prozess anzuvertrauen. Nico vereinbart den Termin, wenn der Entscheider die Zusammenarbeit mit Ihnen besprechen möchte.',
  },
  {
    question: 'Ist der Termin schon ein Vermittlungsauftrag?',
    answer:
      'Nein. Ob der Arbeitgeber Sie beauftragt und welches Vermittlungshonorar Sie vereinbaren, klären Sie direkt mit ihm. Wir können Ihnen weder einen Auftrag noch eine Einstellung garantieren.',
  },
  {
    question: 'Passt das auch, wenn wir zusätzlich Zeitarbeit anbieten?',
    answer:
      'Ja. Die Vermittlung in Festanstellung kann auch nur ein Teil Ihres Geschäfts sein. Wir vereinbaren ausschließlich dafür Termine. Zeitarbeit (Arbeitnehmerüberlassung) und die Vermittlung von Freelancern schließen wir aus.',
  },
  {
    question: 'Wer ruft in unserem Namen an?',
    answer:
      'Nico führt das Erstgespräch mit Ihnen und ruft die Arbeitgeber persönlich in Ihrem Namen an. Er hat rund drei Jahre in der Personaldienstleistung gearbeitet. Die Anrufe gibt er weder an ein Callcenter noch an Junioren weiter.',
  },
  {
    question: 'Können wir das Gebiet und die Berufe eingrenzen?',
    answer:
      'Ja. Wenn Sie beispielsweise Servicetechniker im Rheinland vermitteln, suchen wir dort gezielt nach Arbeitgebern, die Servicetechniker fest einstellen möchten. Sie legen das Gebiet und die Berufsprofile vor dem ersten Anruf mit uns fest.',
  },
  {
    question: 'Wie schließen wir unsere Bestandskunden aus?',
    answer:
      'Sie setzen Ihre Bestandskunden und Arbeitgeber, mit denen Sie bereits im Gespräch sind, auf eine Sperrliste. Wir streichen diese Unternehmen von der Anrufliste. Sie prüfen die Auswahl, bevor Nico anruft.',
  },
  {
    question: 'Was erfahren wir vor dem Termin?',
    answer:
      'Sie erhalten die Kontaktdaten des Entscheiders und eine Gesprächsnotiz. Darin lesen Sie, welche Stelle der Arbeitgeber besetzen möchte, welche Anforderungen er an Kandidaten hat und welche Fragen noch offen sind.',
  },
  {
    question: 'Was kostet die Zusammenarbeit?',
    answer:
      'Wir kalkulieren nach der Zahl passender Arbeitgeber, dem Rechercheaufwand und der gewünschten Terminzahl. Im Erstgespräch nennen wir Ihnen einen Kostenrahmen für ein Pilotprojekt, die laufende Akquise oder die Abrechnung je qualifiziertem Termin.',
  },
  {
    question: 'Wann wird ein Termin abgerechnet?',
    answer:
      'Bei der Abrechnung je Termin zahlen Sie nur für Gespräche, die stattgefunden haben und die vorab vereinbarten Kriterien erfüllen. Für jedes Modell halten wir Vergütung, Laufzeit und Kündigungsfrist vor dem Start schriftlich im Angebot fest.',
  },
  {
    tag: 'Rechtliches',
    question: 'Ist telefonische Kaltakquise im B2B überhaupt erlaubt?',
    answer:
      'Bei Geschäftskunden setzt ein Werbeanruf mindestens eine mutmaßliche Einwilligung voraus (§ 7 Abs. 2 Nr. 1 UWG). Vor dem Anruf müssen konkrete Anhaltspunkte für ein Interesse an unserem Angebot gerade per Telefon vorliegen. Eine Stellenanzeige allein genügt dafür nicht. Wer keine Anrufe möchte, wird nicht erneut kontaktiert. Privatpersonen rufen wir grundsätzlich nicht an.',
    note: 'Allgemeine Einordnung, keine Rechtsberatung. Die ausführliche Fassung mit Quellen steht im Beitrag zu den rechtlichen Grundlagen.',
  },
]

interface HomeProcessStep {
  /** „TAG 0“, „WOCHE 1“ — der Zeitpunkt, nicht die Nummer. */
  phase: string
  /** Aufwand auf Kundenseite, als Kennzeichnung neben der Phase. */
  effort: string
  title: string
  description: string
}

export const homeProcessSteps: HomeProcessStep[] = [
  {
    phase: 'Tag 0',
    effort: `${GESPRAECHSDAUER} Minuten`,
    title: 'Erstgespräch',
    description:
      'Sie besprechen mit Nico, welche Fachkräfte Sie in Festanstellung vermitteln und welche Regionen Sie abdecken.',
  },
  {
    phase: 'Woche 1',
    effort: '45–60 Minuten',
    title: 'Kick-off',
    description:
      'Sie legen fest, welche Stellen zu Ihrer Spezialisierung passen. Wir schließen Ihre Bestandskunden und alle Firmen auf Ihrer Sperrliste aus.',
  },
  {
    phase: 'Woche 1–2',
    effort: 'Ihre Freigabe',
    title: 'Recherche',
    description:
      'Wir prüfen aktuelle Stellenanzeigen und recherchieren, wer über den Einsatz einer Personalvermittlung entscheidet. Sie geben die Firmenliste und die Ansprache frei.',
  },
  {
    phase: 'Ab Woche 2',
    effort: 'Nach Absprache',
    title: 'Übergabe',
    description:
      'Nico klärt, ob die Stelle noch offen ist und der Arbeitgeber mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchte. Zum bestätigten Termin erhalten Sie Kontaktdaten, Anforderungen und offene Fragen.',
  },
]
