'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'
import { homeProcessSteps } from '@/content/home'
import s from './model.module.css'

type Studio = ReturnType<typeof import('./process-renderer').createStudio>

export default function ProcessModel({ step, preview }: { step: number; preview: `data:image/${string}` }) {
  const view = useRef<HTMLCanvasElement>(null)
  const controls = useRef<{ select: (next: number) => void; turn: (amount: number) => void } | null>(null)
  const [mode, setMode] = useState<'preview' | 'interactive' | 'static'>('preview')
  const ready = mode === 'interactive'
  const current = useRef(step)
  useEffect(() => {
    current.current = step
    controls.current?.select(step)
  }, [step])

  useEffect(() => {
    const canvas = view.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let studio: Studio | undefined
    let disposed = false
    let frame = 0
    let last = 0
    let drag: { id: number; x: number; y: number; angle: number } | null = null
    let target = current.current
    const offsets = homeProcessSteps.map((_, i) => Math.sign(i - target))
    const goals = [...offsets]
    let from = [...offsets]
    let progress = 1
    const size = () => Math.min(1100, Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
    let x = 0, targetX = 0, y = 0, targetY = 0
    const render = (time: number) => {
      frame = 0
      const dt = Math.min(42, time - last)
      last = time
      const follow = motion.matches || drag ? 1 : 1 - Math.exp(-dt / 82)
      x += (targetX - x) * follow
      y += (targetY - y) * follow
      progress = motion.matches ? 1 : Math.min(1, progress + dt / 460)
      const ease = 1 - (1 - progress) ** 3
      goals.forEach((goal, i) => {
        offsets[i] = progress === 1 ? goal : from[i] + (goal - from[i]) * ease
      })
      studio?.draw(target, x, y, offsets)
      if (progress < 1 || Math.abs(targetX-x) + Math.abs(targetY-y) > .001) schedule()
    }
    function schedule() {
      if (!frame && !disposed && studio) frame = requestAnimationFrame(render)
    }
    const start = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || !studio) return
      canvas.setPointerCapture(e.pointerId)
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle: x }
    }
    const move = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      targetX = drag.angle + 6 * (e.clientX - drag.x) / canvas.clientWidth
      targetY = Math.max(-.55, Math.min(.55, (e.clientY - drag.y) / 160))
      schedule()
    }
    const release = () => {
      drag = null
      targetX = Math.round(targetX / (2 * Math.PI)) * 2 * Math.PI
      targetY = 0
      schedule()
    }
    const resize = new ResizeObserver(() => {
      // Eine Größenänderung löscht den Canvas. Noch vor dem nächsten Paint neu zeichnen.
      if (!studio || canvas.width === size()) return
      studio.resize(size())
      studio.draw(target, x, y, offsets)
    })
    const lost = () => {
      setMode('static')
      controls.current = null
      resize.disconnect()
      cancelAnimationFrame(frame)
      studio?.dispose()
      studio = undefined
    }
    const start3D = async () => {
      try {
        const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
        if (!context) return lost()
        const { createStudio } = await import('./process-renderer')
        if (disposed) return
        if (context.isContextLost()) return lost()
        studio = createStudio(canvas, size())
        target = current.current
        goals.forEach((_, i) => { offsets[i] = goals[i] = Math.sign(i - target) })
        studio.draw(target, 0, 0)
        resize.observe(canvas)
        controls.current = {
          select(newStep) {
            if (target === newStep) return
            // Bei einem Richtungswechsel direkt an der aktuellen Position ansetzen.
            if (Math.abs(offsets[newStep]) === 1) offsets[newStep] = Math.sign(newStep - target)
            goals[target] = Math.sign(target - newStep)
            goals[newStep] = 0
            from = [...offsets]
            progress = 0
            target = newStep
            targetX = Math.round(x / (2 * Math.PI)) * 2 * Math.PI
            targetY = 0
            schedule()
          },
          turn(amount) {
            targetX = amount ? targetX + amount : Math.round(x / (2 * Math.PI)) * 2 * Math.PI
            schedule()
          },
        }
        setMode('interactive')
      } catch {
        // Das aus derselben Szene gerenderte Standbild bleibt vollständig bedienbar.
        lost()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void start3D()
    }, { rootMargin: '220px' })
    observer.observe(canvas)
    canvas.addEventListener('pointerdown', start)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('lostpointercapture', release)
    canvas.addEventListener('webglcontextlost', lost)
    return () => {
      disposed = true
      observer.disconnect()
      resize.disconnect()
      canvas.removeEventListener('pointerdown', start)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('lostpointercapture', release)
      canvas.removeEventListener('webglcontextlost', lost)
      controls.current = null
      cancelAnimationFrame(frame)
      studio?.dispose()
    }
  }, [])

  return (
    <div className={s.viewer} data-ready={ready}>
      {/* Ohne WebGL oder bei unterbrochenem Download ist jeder Schritt als Bild verfügbar. */}
      {/* Das eingebettete erste Bild überbrückt den Studio-Start. Die großen
          Standbilder werden nur im Fallback oder bei früher Auswahl benötigt. */}
      {!ready && (
        <Image alt="" width={1080} height={810} unoptimized draggable={false}
          src={step === 0 && mode === 'preview' ? preview : '/objects/phase-' + step + '.webp'} />
      )}
      <canvas ref={view} tabIndex={ready ? 0 : -1} role="img"
        aria-label={homeProcessSteps[step].title + (ready ? '. 3D-Modell mit den Pfeiltasten drehen, mit Pos1 zurücksetzen.' : '')}
        onKeyDown={event => {
          if (!['ArrowRight', 'ArrowLeft', 'Home'].includes(event.key)) return
          event.preventDefault()
          controls.current?.turn(event.key === 'Home' ? 0 : event.key === 'ArrowRight' ? .26 : -.26)
        }} onBlur={() => controls.current?.turn(0)}
      />
      <span aria-hidden="true"><MoveHorizontal size={17} /> Zum Drehen ziehen</span>
    </div>
  )
}
