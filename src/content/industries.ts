/** Inhalte der Fachseiten unter /branchen/[branche] und ihrer Verweise. */
export interface IndustryPainPoint {
  title: string
  text: string
}

export interface IndustryStep {
  title: string
  text: string
}

export interface IndustryFAQ {
  question: string
  answer: string
}

export interface IndustryPage {
  slug: string
  shortTitle: string
  headline: string
  summary: string
  metaTitle: string
  metaDescription: string
  kicker: string
  intro: string
  contextTitle: string
  painPoints: IndustryPainPoint[]
  approachTitle: string
  approach: IndustryStep[]
  qualificationTitle: string
  qualification: string[]
  handover: string
  faqs: IndustryFAQ[]
  relatedPosts: string[]
  relatedCities: string[]
}

export const industryPages: IndustryPage[] = [
  {
    slug: 'personaldienstleister',
    shortTitle: 'Arbeitgeberakquise für Personalvermittler',
    headline: 'Arbeitgeberakquise für Personalvermittler',
    summary:
      'So kommen Sie mit Arbeitgebern ins Gespräch, die fest einstellen und für den gesamten Recruiting-Prozess mit Ihnen offen sind.',
    metaTitle: 'Arbeitgeberakquise für Personalvermittler',
    metaDescription:
      'Nico klärt, welche Arbeitgeber fest einstellen und mit Ihnen über Kandidatenvorschläge und die Übernahme des gesamten Recruiting-Prozesses sprechen möchten.',
    kicker: 'Vermittlung in Festanstellung',
    intro:
      'Sie vermitteln Kandidaten in Festanstellung. Wir rufen in Ihrem Namen Arbeitgeber an, die in Ihrer Region passende Stellen zu besetzen haben. Nico klärt, ob die Entscheider offen für Ihre Kandidatenvorschläge sind und sich vorstellen können, Ihnen den gesamten Recruiting-Prozess zu übertragen.',
    contextTitle: 'Wann sich ein Gespräch mit einem Arbeitgeber lohnt',
    painPoints: [
      {
        title: 'Die Stelle ist noch offen',
        text: 'Eine seit zwölf Wochen sichtbare Stellenanzeige kann auf eine schwer zu besetzende Stelle hindeuten. Sie kann auch eine Daueranzeige sein. Nico klärt, ob der Arbeitgeber gerade jemanden fest einstellen möchte und bis wann die Stelle besetzt sein soll.',
      },
      {
        title: 'Die Aufgaben passen zu Ihren Kandidaten',
        text: 'Ein Arbeitgeber sucht einen Buchhalter für die laufende Rechnungsprüfung, ein anderer braucht jemanden für den Jahresabschluss. Wir richten die Suche danach aus, welche Aufgaben Ihre Kandidaten übernehmen können.',
      },
      {
        title: 'Der Arbeitsort liegt in Ihrer Region',
        text: 'Ein Unternehmen mit Sitz in Köln kann für ein Werk in einer anderen Stadt suchen. Für die Auswahl zählt, an welchem Standort die neue Fachkraft arbeiten soll.',
      },
      {
        title: 'Der Arbeitgeber möchte Unterstützung',
        text: 'Wir fragen den Entscheider, ob er passende Kandidaten kennenlernen möchte und welche Aufgaben Sie von der Suche bis zur Einstellung übernehmen können.',
      },
    ],
    approachTitle: 'So übernehmen wir die telefonische Akquise für Sie',
    approach: [
      {
        title: 'Berufe und Einzugsgebiet festlegen',
        text: 'Sie nennen uns die Positionen, die Sie besetzen können, und die Orte, an denen Sie Arbeitgeber gewinnen möchten. Gemeinsam legen wir fest, welche Bestandskunden wir aus der Ansprache ausnehmen.',
      },
      {
        title: 'Arbeitgeber recherchieren',
        text: 'Auf den Karriereseiten der Unternehmen prüfen wir, an welchen Standorten es offene Stellen für Ihre Berufsgruppen gibt. Dabei achten wir auf die Aufgaben und die geplante Festanstellung.',
      },
      {
        title: 'Zuständigkeit und Bedarf klären',
        text: 'Wir finden heraus, wer über die Zusammenarbeit mit einer Personalvermittlung entscheidet. Mit dieser Person besprechen wir die offene Stelle und die Möglichkeit, Kandidaten vorzuschlagen.',
      },
      {
        title: 'Gespräch vereinbaren',
        text: 'Der Entscheider ist offen für Ihre Kandidatenvorschläge und den gesamten Recruiting-Prozess mit Ihnen. Wir vereinbaren den Termin und halten für Sie fest, mit wem Sie über welche Position an welchem Standort sprechen.',
      },
    ],
    qualificationTitle: 'Diese Fragen stellen wir vor der Terminvereinbarung',
    qualification: [
      'Welche Stelle möchten Sie aktuell in Festanstellung besetzen?',
      'Wo wird der neue Mitarbeiter arbeiten?',
      'Welche Erfahrung muss der Kandidat für die Aufgabe mitbringen?',
      'Wer entscheidet bei Ihnen über die Zusammenarbeit mit einer Personalvermittlung?',
      'Würden Sie für die offene Stelle Vorschläge einer Personalvermittlung prüfen?',
      'Können Sie sich vorstellen, uns den gesamten Recruiting-Prozess bis zur Einstellung anzuvertrauen?',
    ],
    handover:
      'Im Termin besprechen Sie mit dem Arbeitgeber das Suchprofil, Ihre Konditionen und das weitere Vorgehen. Ob daraus ein Vermittlungsauftrag wird, entscheidet der Arbeitgeber.',
    faqs: [
      {
        question: 'Wann lohnt sich ein Termin mit einem Einsatzbetrieb für die Festvermittlung?',
        answer:
          'Ein Lager sucht Staplerfahrer für die Nachtschicht. Entscheidend ist, ob der Betrieb die Fahrer selbst fest einstellen möchte. Nico klärt, wie viele Stellen ab wann an welchem Standort offen sind und ob der Einkauf neue Personalvermittler zulässt. Wenn nur bestehende Vertragspartner Vorschläge einreichen dürfen, fragen wir nach dem nächsten Auswahltermin für Vermittler. Für Arbeitnehmerüberlassung vereinbaren wir keine Termine.',
      },
      {
        question: 'Passt die Zusammenarbeit, wenn wir nur teilweise in Festanstellung vermitteln?',
        answer:
          'Ja. Auch wenn Sie als Personaldienstleister mehrere Geschäftsbereiche haben, können Sie uns gezielt für Ihre Festvermittlung einsetzen. Wir sprechen Arbeitgeber ausschließlich auf Stellen an, für die sie selbst Mitarbeiter einstellen möchten.',
      },
      {
        question: 'Übernehmen Sie auch Akquise für Zeitarbeit oder freie Projekte?',
        answer:
          'Nein. Arbeitnehmerüberlassung und die Vermittlung von Freelancern sind von unserer Arbeitgeberakquise ausgeschlossen.',
      },
      {
        question: 'Für welche Berufe können wir neue Kunden gewinnen?',
        answer:
          'Sie bestimmen den Schwerpunkt. Das können zum Beispiel Pflegefachkräfte, Softwareentwickler, Controller oder Industriemechaniker sein. Gemeinsam legen wir fest, welche Qualifikationen und Standorte für Ihre Vermittlung infrage kommen.',
      },
      {
        question: 'Wer sucht und betreut die Kandidaten?',
        answer:
          'Ihre Personalvermittlung übernimmt die Kandidatensuche, Auswahl und Vorstellung beim Arbeitgeber. Unsere Aufgabe ist es, für Sie das erste Gespräch mit dem Entscheider auf Arbeitgeberseite zu vereinbaren.',
      },
      {
        question: 'Was passiert, wenn der Arbeitgeber nur allgemeine Informationen anfordert?',
        answer:
          'Eine Bitte um Unterlagen reicht für einen Termin nicht aus. Wir klären, ob der Arbeitgeber gerade eine passende Stelle besetzen möchte und bereit ist, dazu mit Ihnen über konkrete Vorschläge zu sprechen.',
      },
    ],
    relatedPosts: ['arbeitgeber-gewinnen-personalvermittlung'],
    relatedCities: ['koeln', 'duesseldorf', 'frankfurt'],
  },
  {
    slug: 'it-systemhaeuser',
    shortTitle: 'IT-Festvermittlung bei Systemhäusern',
    headline: 'IT-Systemhäuser als Arbeitgeber für Ihre Kandidaten',
    summary:
      'Welche Systemhäuser passen zu Ihren Kandidaten? Das hängt unter anderem davon ab, ob sie Anwender unterstützen, Netzwerke betreuen oder Kunden vor Ort besuchen.',
    metaTitle: 'IT-Festvermittlung bei Systemhäusern',
    metaDescription:
      'Sie vermitteln IT-Fachkräfte in Festanstellung? So finden wir Systemhäuser, die aktuell einstellen und Vorschläge Ihrer Personalvermittlung prüfen würden.',
    kicker: 'Fachbereich IT',
    intro:
      'Sie vermitteln IT-Fachkräfte in Festanstellung und möchten Systemhäuser als Kunden gewinnen? Wir klären, welche Stellen der Arbeitgeber aktuell besetzen will. Ist der Entscheider offen für Ihre Kandidatenvorschläge und den gesamten Recruiting-Prozess mit Ihnen, vereinbaren wir einen Termin.',
    contextTitle: 'Was hinter einer Stelle in der Systemadministration stecken kann',
    painPoints: [
      {
        title: 'Support für mehrere Kunden',
        text: 'Gehen Anfragen zu Benutzerkonten und Endgeräten ein, ist der direkte Kontakt mit den Anwendern ein wichtiger Teil der Arbeit. Hier kann Erfahrung im telefonischen Support für die Auswahl ausschlaggebend sein.',
      },
      {
        title: 'Betrieb der Infrastruktur',
        text: 'Wer Server betreut und Zugriffsrechte verwaltet, braucht andere Kenntnisse als ein Mitarbeiter im Anwendersupport. Für Ihre Vorauswahl ist wichtig, welche Systeme der neue Mitarbeiter selbst betreuen soll.',
      },
      {
        title: 'Einsätze beim Kunden vor Ort',
        text: 'Ein Systemhaus kann in Hamburg sitzen und Kunden im gesamten Umland betreuen. Für Kandidaten mit einem begrenzten Fahrgebiet kommt es darauf an, wo und wie oft sie vor Ort sein müssen.',
      },
      {
        title: 'Verantwortung für den Bereitschaftsdienst',
        text: 'Bei einer Stelle im IT-Betrieb kann Rufbereitschaft dazugehören. Wenn Ihre Kandidaten nur zu festen Zeiten arbeiten können, ist das eine wichtige Frage für den ersten Kontakt.',
      },
    ],
    approachTitle: 'Ein Beispiel für die Suche nach passenden Systemhäusern',
    approach: [
      {
        title: 'Das Profil eingrenzen',
        text: 'Angenommen, Sie vermitteln Netzwerkadministratoren im Raum Hamburg. Ihre Kandidaten betreuen Firewalls und Standortverbindungen und können Kunden in der Umgebung besuchen.',
      },
      {
        title: 'Die Aufgaben vergleichen',
        text: 'Wir suchen nach Systemhäusern mit offenen Feststellen im Netzwerkbetrieb. Beschreibt die Anzeige vor allem die Einrichtung von Arbeitsplätzen, prüfen wir, welchen Anteil Netzwerktechnik tatsächlich hat.',
      },
      {
        title: 'Das Einsatzgebiet erfragen',
        text: 'Wir fragen das Systemhaus, welche Kundenstandorte der neue Mitarbeiter regelmäßig anfährt und welche Aufgaben er aus dem Büro oder von zu Hause erledigen kann.',
      },
      {
        title: 'Die Zusammenarbeit ansprechen',
        text: 'Mit dem zuständigen Entscheider klären wir, ob das Systemhaus für diese Netzwerkstelle Vorschläge Ihrer Personalvermittlung in Betracht zieht. Bei Interesse vereinbaren wir das Gespräch mit Ihnen.',
      },
    ],
    qualificationTitle: 'Fragen für das erste Telefonat mit einem Systemhaus',
    qualification: [
      'Suchen Sie aktuell einen festen Mitarbeiter für Ihr Netzwerkteam?',
      'Welche Aufgaben übernimmt er im laufenden Betrieb?',
      'Mit welchen Systemen sollte er schon gearbeitet haben?',
      'Wo liegen die Kundenstandorte, die er regelmäßig besucht?',
      'Wer entscheidet bei Ihnen über den Einsatz einer IT-Personalvermittlung?',
      'Würden Sie für die Netzwerkstelle auch Vorschläge eines Vermittlers prüfen?',
    ],
    handover:
      'Im anschließenden Termin können Sie mit dem Entscheider die technischen Anforderungen vertiefen und klären, wie Sie Kandidaten vorstellen dürfen. Der Termin allein ist noch kein Auftrag.',
    faqs: [
      {
        question: 'Kommen auch interne IT-Abteilungen als Arbeitgeber infrage?',
        answer:
          'Ja. Wenn Ihre Kandidaten zum Beispiel die IT eines einzelnen Unternehmens betreuen möchten, beziehen wir nach Absprache Arbeitgeber mit eigener IT-Abteilung in die Suche ein.',
      },
      {
        question: 'Wie gehen Sie mit Stellen um, bei denen der Arbeitsort offen ist?',
        answer:
          'Wir fragen nach, ob der Arbeitgeber eine Tätigkeit von zu Hause aus ermöglicht und für welche Aufgaben Präsenz nötig ist. So lässt sich auch bei mehreren Niederlassungen das Einsatzgebiet einschätzen.',
      },
      {
        question: 'Was gilt bei einer befristeten IT-Migration?',
        answer:
          'Entscheidend ist, ob das Systemhaus selbst einen Mitarbeiter einstellen möchte. Sucht es lediglich einen Freelancer für die Migration, fällt die Anfrage aus der Akquise für Ihre Festvermittlung heraus.',
      },
      {
        question: 'Wer prüft die technischen Kenntnisse der Kandidaten?',
        answer:
          'Sie beurteilen, wer die geforderte Erfahrung mitbringt. Im Termin können Sie mit der IT-Leitung oder dem zuständigen Personalentscheider abstimmen, welche Nachweise das Systemhaus erwartet.',
      },
    ],
    relatedPosts: ['arbeitgeber-gewinnen-personalvermittlung'],
    relatedCities: ['hamburg', 'muenchen', 'koeln'],
  },
]

export function getIndustryBySlug(slug: string): IndustryPage | undefined {
  return industryPages.find((industry) => industry.slug === slug)
}

export function getAllIndustrySlugs(): string[] {
  return industryPages.map((industry) => industry.slug)
}
