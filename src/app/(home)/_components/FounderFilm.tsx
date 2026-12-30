'use client'

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import LiteYouTube from '@/components/ui/LiteYouTube'
import { HOMEPAGE_VIDEO } from '@/lib/youtube'
import s from './founder.module.css'

export default function FounderFilm({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const [session, setSession] = useState(0)

  // Ein neuer Player entfernt das iframe und stoppt die Wiedergabe vollständig.
  function closeVideo() {
    setSession(previous => previous + 1)
  }

  useLayoutEffect(() => {
    if (session) stage.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [session])

  return (
    <div
      className={s.film}
      id="problem"
      ref={stage}
      onKeyDown={event => {
        if (event.key === 'Escape' && event.currentTarget.querySelector('iframe')) closeVideo()
      }}
      onLoadCapture={event => {
        if (event.target instanceof HTMLIFrameElement && document.activeElement === document.body) {
          event.target.focus({ preventScroll: true })
        }
      }}
    >
      <div className={s.portrait}>{children}</div>
      <h3>{HOMEPAGE_VIDEO.title}</h3>
      <LiteYouTube
        key={session}
        id={HOMEPAGE_VIDEO.id}
        thumbnail={false}
        title={HOMEPAGE_VIDEO.title}
        className={s.player}
      />
      <button type="button" className={s.back} onClick={closeVideo}>
        <ArrowLeft size={18} aria-hidden /> Zurück zum Porträt
      </button>
    </div>
  )
}
