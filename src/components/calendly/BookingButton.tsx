'use client'

import { ArrowUpRight } from 'lucide-react'
import { useCalendly } from './CalendlyProvider'
import s from './booking.module.css'

export default function BookingButton() {
  const { openCalendly } = useCalendly()
  return (
    <button className={s.primary} type="button" onClick={openCalendly} aria-haspopup="dialog">
      Erstgespräch buchen <span aria-hidden="true"><ArrowUpRight size={19} strokeWidth={1.85} /></span>
    </button>
  )
}
