'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, LockKeyhole, RotateCcw } from 'lucide-react'
import BookingButton from '@/components/calendly/BookingButton'
import { trackEvent } from '@/lib/analytics'
import s from './fit.module.css'

const steps = [
  {
    title: 'Ihre Vermittlung',
    questions: [
      { id: 'permanent', question: 'Vermitteln Sie Kandidaten in Festanstellung?' },
      { id: 'roles', question: 'Steht fest, welche Positionen Sie besetzen wollen?' },
      { id: 'region', question: 'Wissen Sie, in welchen Regionen Ihre Kandidaten arbeiten möchten?' },
    ],
  },
  {
    title: 'Ihre Akquise',
    questions: [
      { id: 'candidates', question: 'Können Sie für diese Stellen passende Kandidaten ansprechen?' },
      { id: 'need', question: 'Fehlen Ihnen Gespräche mit neuen Arbeitgebern?' },
      { id: 'capacity', question: 'Haben Sie Zeit für die Termine und die Nachbereitung?' },
    ],
  },
] as const

const criteria = steps.flatMap(step => [...step.questions])
type Answers = Partial<Record<(typeof criteria)[number]['id'], boolean>>

function Recommendation({ answers }: { answers: Answers }) {
  if (!answers.permanent) {
    return (
      <>
        <h4 id="fit-conclusion">Unser Angebot gilt für die Vermittlung in Festanstellung.</h4>
        <p>Wenn Sie diesen Bereich aufbauen möchten, wählen Sie zuerst eine konkrete Stelle und prüfen Sie, welche Arbeitgeber und Kandidaten dafür infrage kommen.</p>
      </>
    )
  }

  const ready = answers.need && answers.capacity && answers.candidates
  const suggestions = [
    !answers.need && 'Fragen Sie Ihre bestehenden Kunden, welche Stellen sie als Nächstes besetzen und ob sie Kandidatenvorschläge wünschen.',
    !answers.roles && 'Wählen Sie eine typische Stelle und notieren Sie, welche Qualifikationen unverzichtbar sind.',
    !answers.region && 'Klären Sie, wie weit Ihre Kandidaten pendeln würden und ob sie im Homeoffice arbeiten möchten.',
    !answers.candidates && 'Prüfen Sie für eine konkrete Stelle, welche Kandidaten Sie erreichen und wer wechseln möchte.',
    !answers.capacity && 'Reservieren Sie Zeit für Gespräche und legen Sie fest, wer die Kandidatenvorschläge vorbereitet.',
  ].filter((tip): tip is string => !!tip)

  let title = 'Sie können neue Arbeitgeber ansprechen.'
  if (!answers.need) title = 'Nutzen Sie zuerst Ihre bestehenden Kontakte.'
  else if (!answers.roles || !answers.region) title = 'Grenzen Sie die Suche nach Arbeitgebern ein.'
  else if (!answers.candidates) title = 'Prüfen Sie zuerst, wen Sie vorschlagen könnten.'
  else if (!answers.capacity) title = 'Planen Sie Zeit für neue Arbeitgeber ein.'

  return (
    <>
      <h4 id="fit-conclusion">{title}</h4>
      {suggestions.length > 0 && (
        <ul>{suggestions.map(tip => <li key={tip}>{tip}</li>)}</ul>
      )}
      {ready && (
        <>
          <p>Bringen Sie zum Erstgespräch eine Beispielstelle mit. Wir klären, welche Entscheider wir ansprechen. Wir prüfen, ob der Arbeitgeber fest einstellt und mit Ihnen über Kandidatenvorschläge und den gesamten Recruiting-Prozess sprechen möchte.</p>
          <BookingButton />
        </>
      )}
    </>
  )
}

function Dial({ count }: { count: number }) {
  const progress = count / criteria.length
  return (
    <div className={s.dial} aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id="fit-progress" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#0d3bc6" />
            <stop offset=".54" stopColor="#2863f5" />
            <stop offset="1" stopColor="#74aeff" />
          </linearGradient>
        </defs>
        <g transform="rotate(-90 100 100)">
          <circle cx="100" cy="100" r="80" stroke="#fff" strokeWidth="10" />
          <circle cx="100" cy="100" r="80" stroke="#d4dfef" strokeWidth="8" />
          <circle
            className={s.arc} cx="100" cy="100" r="80" pathLength="1"
            stroke="url(#fit-progress)" strokeWidth="8" strokeDasharray="1"
            strokeDashoffset={1 - progress} strokeLinecap="round"
          />
        </g>
        {criteria.map(({ id }, index) => (
          <circle key={id} cx="100" cy="20" r="1.75" fill={index < count ? '#fff' : '#7188ac'}
            transform={`rotate(${index * 360 / criteria.length} 100 100)`} />
        ))}
      </svg>
      <span className={s.pointer} style={{ transform: `rotate(${progress}turn)` }} />
      <div className={s.face}>
        <div>{count}<span> / {criteria.length}</span></div>
        beantwortet
      </div>
    </div>
  )
}

export default function FitSection() {
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)
  const count = Object.keys(answers).length
  const current = steps[step]
  const finished = step === steps.length

  useEffect(() => {
    if (step === previousStep.current) return
    previousStep.current = step
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [step])

  function choose(id: keyof Answers, value: boolean) {
    if (answers[id] === undefined && count + 1 === criteria.length) {
      trackEvent('fit_check_complete', 'engagement', 'home')
    }
    setAnswers({ ...answers, [id]: value })
  }

  function reset() {
    setAnswers({})
    setStep(0)
    if (step === 0) heading.current?.focus()
  }

  return (
    <section id="passt-das" className={s.section} aria-labelledby="fit-title">
      <div className={s.inner}>
        <div className={s.intro}>
          <div>
            <p className={s.label}>Selbsttest</p>
            <h2 id="fit-title">Was vor dem ersten Anruf <em>zählt.</em></h2>
          </div>
          <p className={s.lead}>
            Sechs Fragen zeigen, was Sie für Gespräche mit neuen Arbeitgebern vorbereiten können.
            Antworten Sie für die Vermittlung in Festanstellung, auch wenn Sie weitere Leistungen anbieten.
          </p>
        </div>

        <div className={s.test}>
          <h3 className={s.heading} ref={heading} tabIndex={-1} aria-describedby={finished ? 'fit-conclusion' : undefined}>
            {current?.title ?? 'Ihre Auswertung'}
          </h3>
          <div className={s.readout}>
            <Dial count={count} />
            <span className={s.srOnly} role="status">{count} von {criteria.length} beantwortet.</span>
          </div>
          <div className={s.content}>
            {steps.map(({ questions, title }, page) => (
              <div key={title} hidden={page !== step}>
                {questions.map(({ id, question }, i) => (
                  <div key={id} className={s.row} role="group" aria-labelledby={`fit-${id}`}>
                    <span className={s.number} aria-hidden="true">
                      {answers[id] === undefined ? `0${page * questions.length + i + 1}` : <Check size={18} strokeWidth={2.5} />}
                    </span>
                    <p id={`fit-${id}`}>{question}</p>
                    <div className={s.switch} data-choice={answers[id]}>
                      {[true, false].map(value => (
                        <button
                          type="button" key={String(value)}
                          onClick={() => choose(id, value)} aria-pressed={answers[id] === value}
                        >
                          {value ? 'Ja' : 'Nein'}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
            {finished && <div className={s.result}><Recommendation answers={answers} /></div>}
            <div className={s.controls}>
              {step > 0 && (
                <button type="button" onClick={() => setStep(finished ? 0 : step - 1)}>
                  <ArrowLeft size={17} aria-hidden />{finished ? 'Antworten ändern' : 'Zurück'}
                </button>
              )}
              {current && (
                <button type="button" className={s.next}
                  disabled={current.questions.some(({ id }) => answers[id] === undefined)}
                  onClick={() => setStep(step + 1)}
                >
                  {step === steps.length - 1 ? 'Auswertung anzeigen' : 'Weiter'}
                  <ArrowRight size={17} aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={s.tools}>
          <p><LockKeyhole size={15} aria-hidden />Ihre Antworten bleiben im Browser.</p>
          <button type="button" disabled={!count} onClick={reset}>
            <RotateCcw size={16} aria-hidden />Zurücksetzen
          </button>
        </div>
        <div className={s.resources}>
          <p>Was könnten zusätzliche Vermittlungen einbringen?</p>
          <Link href="#umsatzrechner">Umsatzpotenzial berechnen <ArrowRight size={17} aria-hidden /></Link>
        </div>
      </div>
    </section>
  )
}
