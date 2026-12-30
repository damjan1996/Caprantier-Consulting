'use client'

import Link from 'next/link'
import { useState, type KeyboardEvent } from 'react'
import { ArrowRight, CalendarCheck, CalendarClock, PhoneCall, PhoneOff } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import CallSignal from './CallSignal'
import s from './call.module.css'

const examples = [
  {
    label: 'Bedarf vorhanden',
    reply: 'Bisher war niemand dabei, der schon eine Spätschicht geleitet hat. Und mir fehlt die Zeit für die Vorauswahl.',
    answer: 'Sollen wir am Donnerstag um zehn besprechen, wen wir Ihnen vorstellen können und wie wir Sie von der Suche bis zur Einstellung begleiten?',
    response: 'Ja, Donnerstag passt. Ich entscheide, wen wir beauftragen. Mich interessiert, was es kostet, wenn Sie den gesamten Recruiting-Prozess übernehmen.',
    icon: CalendarCheck,
    outcome: 'Termin am Donnerstag um 10 Uhr',
    note: 'Die Personalleitung ist offen für Kandidatenvorschläge und den gesamten Recruiting-Prozess. Besprechen Sie Aufgabenverteilung und Honorar.',
  },
  {
    label: 'Zeitpunkt offen',
    reply: 'Wir führen noch eigene Bewerbungsgespräche. Ende Juni wissen wir mehr.',
    answer: 'Darf ich Anfang Juli nachfragen, ob Sie noch Unterstützung bei der Suche brauchen?',
    response: 'Ja, rufen Sie mich dann gern wieder an.',
    icon: CalendarClock,
    outcome: 'Wiedervorlage für Anfang Juli',
    note: 'Wir rufen auf Wunsch der Personalleitung Anfang Juli wieder an. Bis dahin bleibt Ihr Kalender frei.',
  },
  {
    label: 'Kein Interesse',
    reply: 'Wir haben uns gerade für einen internen Bewerber entschieden.',
    answer: 'Verstanden. Vielen Dank für Ihre Zeit und einen schönen Tag.',
    response: 'Danke, Ihnen auch.',
    icon: PhoneOff,
    outcome: 'Gespräch beendet',
    note: 'Die Stelle ist vergeben. Wir vermerken die Absage und beenden die Ansprache.',
  },
]

export default function CallScene() {
  const [selected, setSelected] = useState(0)
  const { reply, answer, response, icon: Icon, outcome, note } = examples[selected]

  function choose(index: number) {
    setSelected(index)
    trackEvent('call_example', 'engagement', 'variant_' + index)
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = examples.length - 1
    let next: number
    switch (event.key) {
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break
      case 'ArrowRight': next = index === last ? 0 : index + 1; break
      case 'Home': next = 0; break
      case 'End': next = last; break
      default: return
    }
    event.preventDefault()
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
    choose(next)
  }

  return (
    <section id="telefon" className={s.scene} aria-labelledby="call-title">
      <div className={s.stage}>
        <div className={s.intro}>
          <p className={s.label}><PhoneCall size={17} aria-hidden /> Beispielanruf</p>
          <h2 id="call-title">Wann ein Anruf <em>zum Termin wird.</em></h2>
          <p className={s.lead}>
            Ein Logistikunternehmen sucht einen Schichtleiter in Festanstellung. Dieser fiktive Ausschnitt zeigt, wie die Antwort der Personalleitung den nächsten Schritt bestimmt.
          </p>
          <CallSignal variant={selected} />
        </div>

        <div className={s.transcript}>
          <div className={s.dialog}>
            <p className={s.turn}>
              <span className={s.byline}><b>Personalvermittlung</b><span>Fiktives Beispiel</span></span>
              „Sie sagten, die Spätschicht läuft gerade ohne feste Leitung. Wie weit sind Sie mit der Suche?“
            </p>
            <div className={s.turn + ' ' + s.client}>
              <b>Antwort der Personalleitung wählen</b>
              <div className={s.options} role="group" aria-label="Antwort der Personalleitung">
                <span aria-hidden className={s.marker} style={{ transform: 'translateX(' + selected * 100 + '%)' }} />
                {examples.map(({ label }, index) => (
                  <button
                    type="button"
                    key={label}
                    aria-pressed={selected === index}
                    aria-controls="call-exchange"
                    onClick={() => choose(index)}
                    onKeyDown={event => navigate(event, index)}
                  >
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div id="call-exchange" aria-live="polite" aria-atomic="true">
            <div key={selected} className={s.exchange}>
              <div className={s.dialog}>
                <p>„{reply}“</p>
                <p className={s.turn}><b>Personalvermittlung</b>„{answer}“</p>
                <p className={s.turn + ' ' + s.client}><b>Personalleitung</b>„{response}“</p>
              </div>
              <div className={s.handoff}>
                <Icon size={24} strokeWidth={1.7} aria-hidden />
                <div>
                  <h3>{outcome}</h3>
                  <p>{note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Link href="#qualifikation" className={s.more}>
          So qualifizieren wir Termine <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  )
}
