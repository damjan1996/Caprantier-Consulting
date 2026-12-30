'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

/** Der native Dialog begrenzt den Tastaturfokus und gibt ihn beim Schließen zurück. */
export default function ConsentDialog({ titleId, onDismiss, children }: {
  titleId: string
  onDismiss: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const modal = ref.current!
    const opener = document.activeElement
    modal.showModal()
    return () => {
      modal.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={onDismiss}
      onClick={e => { if (e.target === e.currentTarget) onDismiss() }}
      className="m-auto max-h-[92dvh] w-[92vw] max-w-lg overflow-y-auto overscroll-contain rounded-2xl bg-white text-foreground shadow-xl backdrop:bg-slate-950/50"
    >
      <div className="relative p-4 sm:p-6 md:p-8">
        <button type="button" aria-label="Schließen" onClick={onDismiss}
          className="absolute right-3 top-3 rounded-full p-3 text-muted-foreground hover:bg-muted hover:text-foreground">
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
