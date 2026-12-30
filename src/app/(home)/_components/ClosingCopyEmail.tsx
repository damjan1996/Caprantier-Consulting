'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import s from './closing.module.css'

export default function ClosingCopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<'copied' | 'blocked' | null>(null)

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(null), 3000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('blocked')
    }
  }

  return (
    <>
      <button
        className={s.copy}
        type="button"
        onClick={copyEmail}
        aria-label="E-Mail-Adresse kopieren"
        title="E-Mail-Adresse kopieren"
      >
        {status === 'copied' ? <Check size={17} aria-hidden /> : <Copy size={16} aria-hidden />}
      </button>
      <span className={s.feedback} role="status">
        {status === 'copied' && 'E-Mail-Adresse kopiert'}
        {status === 'blocked' && 'Bitte die Adresse manuell kopieren.'}
      </span>
    </>
  )
}
