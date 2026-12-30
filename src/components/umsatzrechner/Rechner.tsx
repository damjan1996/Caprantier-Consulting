'use client'

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import s from './rechner.module.css'

const fields = [
  { id: 'termine', label: 'Arbeitgebertermine', hint: 'Geführte Erstgespräche', unit: '', max: 10000, initial: '20' },
  { id: 'auftrag', label: 'Auftragsquote', hint: 'Anteil der Termine mit Auftrag', unit: '%', max: 100, initial: '25' },
  { id: 'besetzung', label: 'Besetzungsquote', hint: 'Anteil der Aufträge mit Besetzung', unit: '%', max: 100, initial: '40' },
  { id: 'honorar', label: 'Vermittlungshonorar', hint: 'Pro besetzter Stelle', unit: '€', max: 999999, initial: '8000' },
]

const start = fields.map(field => field.initial)
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 8 })
const euros = new Intl.NumberFormat('de-DE', {
  style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2,
})

function parseValue(raw: string, field: (typeof fields)[number]) {
  const text = raw.trim()
  const isRate = field.unit === '%'
  if (isRate && !/^\d+([,.]\d{0,2})?$/.test(text)) return null
  if (!isRate && !/^(\d+|\d{1,3}([.\s]\d{3})+)$/.test(text)) return null
  const value = Number(isRate ? text.replace(',', '.') : text.replace(/[.\s]/g, ''))
  return value <= field.max ? value : null
}

function calculate(values: (number | null)[]) {
  const [meetings, orderRate, placementRate, fee] = values
  // Erst bei der Ausgabe runden, auch bei anteiligen Besetzungen.
  const orders = meetings === null || orderRate === null ? null : meetings * orderRate / 100
  const placements = orders === null || placementRate === null ? null : orders * placementRate / 100
  const total = placements === null || fee === null ? null : euros.format(placements * fee)
  const stages = [
    { label: meetings === 1 ? 'Termin' : 'Termine', count: meetings },
    { label: orders === 1 ? 'Auftrag' : 'Aufträge', count: orders },
    { label: placements === 1 ? 'Besetzung' : 'Besetzungen', count: placements },
  ]

  return { meetings, placements, total, stages, fee }
}

function Result({ total, meetings, placements, stages, fee }: ReturnType<typeof calculate>) {
  return (
    <>
      <output
        className={total === null ? s.invalid : s.amount}
        aria-labelledby="honorarumsatz"
        data-size={total && (total.length > 13 ? 'small' : total.length > 9 ? 'medium' : 'large')}
      >
        {total ?? 'Bitte prüfen Sie Ihre Angaben.'}
      </output>
      <p className={s.formula}>
        {placements === null ? '–' : format.format(placements)} {stages[2].label} × {fee === null ? '–' : euros.format(fee)}
      </p>
      <ol className={s.stages}>
        {stages.map(({ label, count }) => (
          <li key={label}>
            <span>{label}</span>
            <strong>{count === null ? '–' : format.format(count)}</strong>
            <div className={s.track} aria-hidden="true">
              <span style={{ transform: 'scaleX(' + (meetings && count ? count / meetings : 0) + ')' }} />
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

export default function Rechner({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  const [values, setValues] = useState(start)
  const numbers = values.map((value, i) => parseValue(value, fields[i]))
  const result = calculate(numbers)

  function change(index: number, value: string) {
    setValues(current => current.map((old, i) => i === index ? value : old))
  }

  return (
    <section className={s.panel} aria-labelledby="annahmen">
      <div className={s.inputs}>
        <div className={s.preview} aria-hidden="true">
          <span>Honorarumsatz</span>
          <strong>{result.total ?? '–'}</strong>
        </div>
        <div className={s.toolbar}>
          <Heading id="annahmen">Ihre Annahmen</Heading>
          <button type="button" onClick={() => setValues(start)} aria-label="Beispielwerte wiederherstellen">
            <RotateCcw size={16} aria-hidden /> Beispielwerte
          </button>
        </div>
        {fields.map(({ id, label, unit, hint, max }, i) => {
          const isRate = unit === '%'
          const number = numbers[i]
          const suffix = isRate ? ' in %' : unit === '€' ? ' in Euro' : ''
          const error = isRate
            ? 'Geben Sie 0 bis 100 mit höchstens zwei Nachkommastellen ein.'
            : 'Geben Sie eine ganze Zahl von 0 bis ' + format.format(max) + ' ein.'
          return (
            <div className={s.field} key={id}>
              <div className={s.row}>
                <div>
                  <label htmlFor={id}>{label}</label>
                  <div className={s.hint} id={id + '-hint'}>{hint}</div>
                </div>
                <div className={s.control}>
                  <input
                    id={id}
                    inputMode={isRate ? 'decimal' : 'numeric'}
                    autoComplete="off"
                    aria-label={label + suffix}
                    aria-invalid={number === null}
                    aria-describedby={id + (number === null ? '-error' : '-hint')}
                    value={values[i]}
                    onFocus={event => event.currentTarget.select()}
                    onChange={event => change(i, event.target.value)}
                  />
                  {unit && <span aria-hidden="true">{unit}</span>}
                </div>
              </div>
              {isRate && (
                <input
                  type="range"
                  className={s.slider}
                  aria-label={label + ' anpassen'}
                  aria-valuetext={format.format(number ?? 0) + ' Prozent'}
                  min="0"
                  max="100"
                  step="any"
                  value={number ?? 0}
                  onChange={event => change(i, String(Math.round(event.target.valueAsNumber)))}
                  style={{ backgroundSize: (number ?? 0) + '% 5px, 100% 5px' }}
                />
              )}
              {number === null && <small className={s.error} id={id + '-error'}>{error}</small>}
            </div>
          )
        })}
        <p className={s.privacy}>Ihre Eingaben bleiben im Browser.</p>
      </div>
      <div className={s.result}>
        <Heading id="honorarumsatz">Potenzieller Honorarumsatz</Heading>
        <Result {...result} />
        <p className={s.note}>
          Die Rechnung zeigt ein Szenario. Sie erlaubt keine Umsatzprognose.
          Ein Termin garantiert keinen Auftrag.
        </p>
      </div>
    </section>
  )
}
