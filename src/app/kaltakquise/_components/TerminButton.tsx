'use client'

import { useCalendly } from '@/components/calendly/CalendlyProvider'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import styles from '@/components/seite/basis.module.css'

/** Nur der Buchungsbutton braucht den Calendly-Kontext im Browser. */
export default function TerminButton({ label }: { label?: string }) {
  const { openCalendly, onHover } = useCalendly()

  return (
    <button
      type="button"
      className={label ? `${styles.btnDark} ${styles.btnSmall}` : styles.btnPrimary}
      onClick={openCalendly}
      onMouseEnter={onHover}
      aria-haspopup="dialog"
    >
      <span>{label ?? 'Erstgespräch buchen'}</span>
      <span className={styles.btnHint}>{GESPRAECHSDAUER} Min.</span>
    </button>
  )
}
