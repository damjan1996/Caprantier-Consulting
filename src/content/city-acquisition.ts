/**
 * Ortsbezogene Inhalte für die zweite Stadt-Seitenfamilie `/kaltakquise/[stadt]`.
 *
 * Hintergrund (AP-5 des Auftrags "Sichtbarkeit", 10.09.2026): Das Muster
 * `vertriebsagentur [stadt]` unter `/leistungen/[stadt]` trägt messbar --
 * Frankfurt auf Position 2, Düsseldorf auf 4, sechs weitere Städte in den
 * Top 10. Die zweite Begriffsfamilie `kaltakquise agentur [stadt]` und
 * `telefonakquise agentur [stadt]` fällt dagegen an Wettbewerber.
 *
 * Der Auftrag ist dabei ausdrücklich: **keine Kopie der Texte.** Eine zweite
 * Seitenfamilie mit denselben Absätzen erzeugt genau das Dünn-Content-Problem
 * eine Ebene höher, an dem der Blog gescheitert ist. Jede Stadt bekommt
 * deshalb hier eigene Absätze mit lokalem Bezug --
 * Branchenstruktur, Ansprechpartner und ein Beispiel für eine zu besetzende Stelle.
 *
 * `scripts/check-content-duplication.mjs` prüft bei jedem `pnpm verify`, dass
 * sich kein Textblock über zwei Städte hinweg wiederholt und dass sich diese
 * Texte nicht mit `regionalText` aus `cities.ts` überschneiden.
 */

export interface CityAcquisition {
  /** Wirtschaftsstruktur vor Ort, zwei bis drei Sätze. Eigenständig je Stadt. */
  marktText: string
  /** Arbeitgeber und Entscheider für die Personalvermittlung. */
  zielgruppenText: string
  /** Fiktives Stellenbeispiel, keine Referenz oder konkrete Ausschreibung. */
  beispiel: {
    /** Berufsbezeichnung im Plural, auch für die Meta-Description. */
    beruf: string
    text: string
  }
  /** Leitbranchen am Ort, für Stadtseite und Übersicht. */
  leitbranchen: string[]
}

export const cityAcquisition: Record<string, CityAcquisition> = {
  koeln: {
    marktText:
      'Köln ist der Sitz von Carpantier Consulting. Medien, Versicherungswirtschaft und ein breiter inhabergeführter Mittelstand liegen hier nah beieinander.',
    zielgruppenText:
      '„Wer betreut Ihre Schnittplätze, wenn der Server ausfällt?“ Mit dieser Frage klären wir bei der Telefonakquise in Köln, ob eine Medienagentur die Technik selbst betreut. Liegt die Aufgabe beim Produktionspartner, fragen wir nach, wer die IT-Fachkraft fest einstellen will und über die Zusammenarbeit mit einer Personalvermittlung entscheidet.',
    beispiel: {
      beruf: 'Kundenberater',
      text: 'Sucht ein Versicherer Verstärkung für die Betreuung bestehender Verträge oder für den Außendienst? Die Antwort hilft Ihnen einzuschätzen, welche Erfahrung Ihre Kandidaten mitbringen sollten.',
    },
    leitbranchen: ['Medien und Agenturen', 'Versicherungswirtschaft', 'IT-Dienstleistung', 'Handel und Logistik'],
  },
  duesseldorf: {
    marktText:
      'Düsseldorf ist Landeshauptstadt, Messestandort und Sitz vieler Landesgesellschaften internationaler Konzerne. Neben dem klassischen Mittelstand gibt es hier deshalb Niederlassungen, deren Budgetentscheidungen an anderer Stelle fallen.',
    zielgruppenText:
      'Zwischen Medienhafen und Ratinger Umland kommen etwa Agenturen, IT-Dienstleister und Handelsunternehmen infrage. Bei einer Niederlassung fragen wir nach, ob sie selbst eine Personalvermittlung einschalten darf oder dafür die Zentrale zuständig ist.',
    beispiel: {
      beruf: 'Einkäufer',
      text: 'Ein Modehändler möchte sein Einkaufsteam erweitern. Für Ihre Vorauswahl macht es einen Unterschied, ob der neue Mitarbeiter ein Sortiment verantwortet oder sich um laufende Bestellungen kümmert.',
    },
    leitbranchen: ['Unternehmensberatung', 'Werbung und Kommunikation', 'Mode und Handel', 'Telekommunikation'],
  },
  bonn: {
    marktText:
      'Bonn ist geprägt von Telekommunikation, Wissenschaft sowie Bundesbehörden und internationalen Organisationen. Der Mittelstand im Rhein-Sieg-Kreis arbeitet häufig als Zulieferer oder Dienstleister für dieses Umfeld.',
    zielgruppenText:
      'Für Vermittler von IT-Fachkräften kommen etwa Dienstleister im Rhein-Sieg-Kreis infrage. Arbeitet ein Unternehmen für eine Behörde, klären wir, ob es selbst Personal fest einstellen will und wer darüber entscheidet.',
    beispiel: {
      beruf: 'IT-Sicherheitsberater',
      text: 'Soll der Berater die eigenen Systeme des Arbeitgebers absichern oder Kunden bei der Einführung von Sicherheitskonzepten betreuen? Schon diese Frage grenzt die passenden Profile ein.',
    },
    leitbranchen: ['Telekommunikation', 'Wissenschaft und Forschung', 'Öffentliche Auftraggeber', 'IT-Sicherheit'],
  },
  essen: {
    marktText:
      'Essen hat den Wandel von der Montanindustrie zum Dienstleistungs- und Energiestandort weitgehend vollzogen. Zwei Konzernzentralen der Energiewirtschaft und ein dichtes Netz technischer Dienstleister bestimmen das Bild – und mit ihnen ein Mittelstand, der überwiegend als Zulieferer und Instandhalter arbeitet.',
    zielgruppenText:
      'Bei einem Instandhaltungsbetrieb im Umfeld der Essener Energiewirtschaft kann der technische Leiter den Bedarf beschreiben. Wir klären zusätzlich, wer über die Zusammenarbeit mit Ihrer Personalvermittlung entscheidet.',
    beispiel: {
      beruf: 'Servicetechniker',
      text: 'Bleibt der Einsatzort ein festes Werk in Essen oder betreut der Techniker mehrere Anlagen im Revier? Für Kandidaten mit begrenzter Reisebereitschaft ist das ein wichtiger Unterschied.',
    },
    leitbranchen: ['Energiewirtschaft', 'Technische Dienstleistung', 'Instandhaltung', 'Logistik'],
  },
  dortmund: {
    marktText:
      'Dortmund hat sich über den Technologiepark und die Hochschulen zu einem wichtigen IT-Standort Westfalens entwickelt. Neben den jungen Software- und Logistikunternehmen steht ein traditionsreicher Maschinenbau.',
    zielgruppenText:
      'Bei Softwarehäusern rund um das Technologiezentrum und bei Maschinenbauern prüfen wir, welches Team Verstärkung sucht. Wir fragen die Entwicklungsleitung, ob sie auch Kandidaten einer externen Personalvermittlung berücksichtigen würde.',
    beispiel: {
      beruf: 'Softwareentwickler',
      text: 'Geht es um die Steuerung einer Maschine oder um Software für die Lagerverwaltung? So können Sie vor dem Termin einschätzen, ob die Projekterfahrung Ihrer Kandidaten zur Aufgabe passt.',
    },
    leitbranchen: ['Software und IT', 'Logistik', 'Maschinenbau', 'Versicherungen'],
  },
  frankfurt: {
    marktText:
      'Frankfurt ist ein bedeutender Finanzplatz Europas. Compliance-Anforderungen und formalisierte Beschaffungsprozesse prägen dort auch viele mittelständische Zulieferer. Daneben steht ein Rhein-Main-Umland mit klassischem Mittelstand und viel Logistik.',
    zielgruppenText:
      'Bei Finanzdienstleistern und ihren IT-Partnern prüfen wir, ob der Arbeitgeber neue Personalvermittler berücksichtigt. Gibt es eine feste Lieferantenliste, fragen wir nach, wer über die Aufnahme entscheidet.',
    beispiel: {
      beruf: 'Compliance-Experten',
      text: 'Soll der neue Mitarbeiter einzelne Verdachtsfälle prüfen oder interne Kontrollverfahren entwickeln? Anhand der Aufgabe können Sie gezielt Kandidaten mit entsprechender Erfahrung auswählen.',
    },
    leitbranchen: ['Finanzdienstleistung', 'IT und Rechenzentren', 'Logistik und Luftfracht', 'Beratung'],
  },
  muenchen: {
    marktText:
      'München verbindet Konzernzentralen, eine aktive Technologieszene und einen wohlhabenden Mittelstand im Umland. Besonders viele Software- und IT-Unternehmen haben hier ihren Sitz.',
    zielgruppenText:
      'Bei einem Münchner Softwareanbieter fragen wir, ob die Personalabteilung oder der Leiter des künftigen Teams die Auswahl der Vermittler trifft. Auch IT-Systemhäuser und spezialisierte Beratungen kommen als Arbeitgeber infrage.',
    beispiel: {
      beruf: 'Vertriebsmitarbeiter',
      text: 'Sucht der Softwareanbieter jemanden für die Gewinnung neuer Kunden oder für den Ausbau bestehender Großkunden? So lässt sich klären, welche Vertriebserfahrung für die Festanstellung zählt.',
    },
    leitbranchen: ['Software und SaaS', 'Automotive-Zulieferung', 'Versicherung', 'Medien'],
  },
  hamburg: {
    marktText:
      'Hamburg lebt von Hafen, Handel und Medien. Dazu kommt eine große Zahl inhabergeführter Handelshäuser.',
    zielgruppenText:
      'Vermitteln Sie kaufmännische Fachkräfte, kommen Hamburger Handelshäuser und Logistikunternehmen infrage. Gerade im inhabergeführten Außenhandel fragen wir direkt bei der Geschäftsführung nach, ob sie Kandidaten über Sie kennenlernen möchte.',
    beispiel: {
      beruf: 'Speditionskaufleute',
      text: 'Geht es um Seefracht im Import oder um die Organisation der Weiterfahrt per Lkw? Für Ihren Termin ist interessant, welchen Teil der Transportkette der neue Mitarbeiter übernehmen soll.',
    },
    leitbranchen: ['Außenhandel', 'Logistik und Hafenwirtschaft', 'Medien und Verlage', 'Konsumgüter'],
  },
  berlin: {
    marktText:
      'Berlin hat viele junge Unternehmen und zugleich einen stark öffentlich geprägten Sektor. Die Beschaffung läuft in jungen Unternehmen formloser und schneller ab, im öffentlichen Sektor stärker formalisiert.',
    zielgruppenText:
      'Bei jungen Berliner Softwareunternehmen kann ein Bereichsleiter ein eigenes Personalbudget haben. Im Gespräch klären wir, ob er auch über den Einsatz einer Personalvermittlung entscheiden kann.',
    beispiel: {
      beruf: 'Produktmanager',
      text: 'Soll der Produktmanager ein bestehendes Angebot weiterentwickeln oder ein neues Produkt an den Markt bringen? Die Antwort zeigt Ihnen, welche Erfahrung Sie im Termin in den Vordergrund stellen können.',
    },
    leitbranchen: ['Software und Digitalwirtschaft', 'Kreativwirtschaft', 'Gesundheitswirtschaft', 'Öffentlicher Sektor'],
  },
  stuttgart: {
    marktText:
      'Der Großraum Stuttgart ist stark von mittelständischen Zulieferern der Automobil- und Maschinenbauindustrie geprägt. Viele dieser Betriebe sind seit Generationen inhabergeführt.',
    zielgruppenText:
      'Bei einem Zulieferer im Raum Stuttgart kann der Bedarf in einem einzelnen Werk entstehen. Wir prüfen, ob die Werkleitung selbst Kandidatenvorschläge annimmt oder die zentrale Personalabteilung die Vermittler auswählt.',
    beispiel: {
      beruf: 'Qualitätsingenieure',
      text: 'Liegt der Schwerpunkt auf der Prüfung von Zulieferteilen oder auf der Qualitätssicherung in der eigenen Fertigung? Sie erfahren, für welchen Bereich der Arbeitgeber eine feste Stelle besetzen will.',
    },
    leitbranchen: ['Automobilzulieferung', 'Maschinenbau', 'Engineering-Dienstleistung', 'Messtechnik'],
  },
  hannover: {
    marktText:
      'Hannover ist Messestadt, Versicherungsstandort und Zentrum eines flächigen niedersächsischen Mittelstands. Der Messekalender gibt dem Geschäftsjahr vieler Unternehmen im Umland eine feste Struktur.',
    zielgruppenText:
      'In Hannover betrachten wir zum Beispiel Versicherer und Maklerbüros. Bei einem Makler kann der Inhaber selbst über die Zusammenarbeit mit Ihnen entscheiden. Beim Versicherer fragen wir nach dem Verantwortlichen für den jeweiligen Fachbereich.',
    beispiel: {
      beruf: 'Sachbearbeiter',
      text: 'Geht es um die Bearbeitung von Schäden oder um die Verwaltung von Verträgen? Wenn Sie Versicherungskaufleute vermitteln, können Sie so vorab den passenden Schwerpunkt auswählen.',
    },
    leitbranchen: ['Messewirtschaft', 'Versicherung', 'Industriedienstleistung', 'Nutzfahrzeuge'],
  },
  leipzig: {
    marktText:
      'Leipzig wächst seit Jahren, getragen von Logistik, Automobilfertigung und einer wachsenden Digitalwirtschaft. Viele Unternehmen befinden sich in der Phase, in der aus dem Gründerbetrieb eine Organisation wird.',
    zielgruppenText:
      'Bei einem wachsenden Leipziger Logistikbetrieb klären wir, ob die Standortleitung bereits über Neueinstellungen entscheidet. Liegt die Auswahl der Personalvermittlung noch beim Gründer, suchen wir das Gespräch mit ihm.',
    beispiel: {
      beruf: 'Disponenten',
      text: 'Soll der Disponent Touren für den eigenen Fuhrpark planen oder Transporte an externe Speditionen vergeben? Für die Vorauswahl Ihrer Kandidaten ist die konkrete Verantwortung entscheidend.',
    },
    leitbranchen: ['Logistik', 'Automobilfertigung', 'Digitalwirtschaft', 'Energie'],
  },
  dresden: {
    marktText:
      'Dresden ist ein bedeutender Mikroelektronikstandort Europas. Um die Halbleiterfertigung hat sich ein Netz spezialisierter Zulieferer sowie Reinraum- und Messtechnikdienstleister gebildet, deren Zielmärkte häufig international sind.',
    zielgruppenText:
      'Für technische Profile kommen Ingenieurbüros und Ausrüster der Dresdner Halbleiterfertigung infrage. Mit der zuständigen Leitung klären wir, ob sie für eine feste Stelle auch Vorschläge Ihrer Personalvermittlung prüfen würde.',
    beispiel: {
      beruf: 'Messtechniker',
      text: 'Ist Erfahrung im Reinraum zwingend erforderlich oder bietet der Arbeitgeber eine Einarbeitung an? So können Sie auch Kandidaten aus benachbarten Bereichen der Messtechnik gezielt einschätzen.',
    },
    leitbranchen: ['Mikroelektronik', 'Reinraumtechnik', 'Forschung', 'Softwareentwicklung'],
  },
  nuernberg: {
    marktText:
      'Die Metropolregion Nürnberg verbindet klassische Industrie mit einem starken Markt für Automatisierungs- und Medizintechnik. Fürth, Erlangen und Nürnberg bilden einen zusammenhängenden Wirtschaftsraum, in dem viele Zulieferbeziehungen über Jahrzehnte gewachsen sind.',
    zielgruppenText:
      'Bei einem Automatisierungsspezialisten mit mehreren Standorten fragen wir nach, ob die Stelle in Nürnberg, Fürth oder Erlangen angesiedelt ist. Dann klären wir, wer für diesen Standort mit Personalvermittlern zusammenarbeitet.',
    beispiel: {
      beruf: 'SPS-Programmierer',
      text: 'Sucht das Unternehmen Verstärkung für die Entwicklung vor Ort oder für die Inbetriebnahme beim Kunden? Damit können Sie den Reiseanteil schon bei der Auswahl möglicher Kandidaten berücksichtigen.',
    },
    leitbranchen: ['Automatisierungstechnik', 'Medizintechnik', 'Marktforschung', 'Logistik'],
  },
  bremen: {
    marktText:
      'Bremen verbindet Hafenwirtschaft mit Luft- und Raumfahrt sowie einer bedeutenden Nahrungsmittelindustrie. Der Wirtschaftsraum ist überschaubar und gut vernetzt.',
    zielgruppenText:
      'Bei Bremer Zulieferern der Luftfahrt- und Lebensmittelbranche gleichen wir die Firmen vorab mit Ihren bestehenden Kontakten ab. Bei neuen Arbeitgebern klären wir, wer die Zusammenarbeit mit einem Personalvermittler freigibt.',
    beispiel: {
      beruf: 'Produktionsplaner',
      text: 'Soll der Produktionsplaner die Materialversorgung sichern oder die Auslastung einzelner Fertigungslinien steuern? So lässt sich im Termin direkt über die Erfahrung sprechen, die der Betrieb braucht.',
    },
    leitbranchen: ['Luft- und Raumfahrt', 'Hafenwirtschaft', 'Nahrungsmittelindustrie', 'Windenergie'],
  },
}

export function getCityAcquisition(slug: string): CityAcquisition | undefined {
  return cityAcquisition[slug]
}
