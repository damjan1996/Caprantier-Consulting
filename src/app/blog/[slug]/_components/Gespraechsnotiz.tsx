import { Download } from 'lucide-react'

const vorlage = `Gesprächsnotiz für die Festvermittlung

Arbeitgeber, Arbeitsort und Kennziffer

Stelle, Quelle und Stand der Anzeige

Offene Frage vor dem Anruf

Gespräch am / mit / Funktion

Sucht der Arbeitgeber aktuell für eine Festanstellung im eigenen Haus?

Was muss der Kandidat nach der Einarbeitung selbstständig können?

Wann muss der Kandidat starten und warum?

Was hat den bisherigen Bewerbern gefehlt?

Würde der Arbeitgeber unsere Kandidatenvorschläge für diese Stelle prüfen?

Wer entscheidet über einen weiteren Vermittler?

Ergebnis des Gesprächs
[ ] Termin mit dem Entscheider vereinbart
[ ] Rückruf gewünscht
[ ] Vorgang abgeschlossen

Nächster Schritt, Datum, Uhrzeit, Gesprächsweg und Teilnehmer

Was ist noch offen? Zum Beispiel Gehalt, Arbeitszeit, Honorar und Auftrag

Erste Frage für das nächste Gespräch

`.replaceAll('\n', '\r\n')

export default function Gespraechsnotiz() {
  return (
    <aside id="gespraechsnotiz" className="mt-8 scroll-mt-28 rounded-2xl border border-primary/20 p-5 md:p-7">
      <h2 className="text-xl font-bold text-foreground">Gesprächsnotiz für den nächsten Anruf</h2>
      <p className="mt-2 mb-4 text-muted-foreground">
        Öffnen Sie die Textdatei in Ihrem Editor oder kopieren Sie die Fragen in Ihr CRM.
        Für jeden Arbeitgeber können Sie eine eigene Kopie ausfüllen.
      </p>
      <a
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
        download="Gespraechsnotiz-Festvermittlung.txt"
        href={`data:text/plain;charset=utf-8,${encodeURIComponent(vorlage)}`}
      >
        <Download size={18} aria-hidden="true" />
        Vorlage herunterladen (TXT)
      </a>
    </aside>
  )
}
