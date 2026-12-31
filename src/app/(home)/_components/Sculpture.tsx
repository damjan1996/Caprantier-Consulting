'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import s from './artwork.module.css'

type Props = { variant: 'hero' | 'end'; preview: `data:image/${string}` }

/** Nur das gerenderte Glas folgt der Maus, das Porträt bleibt fest. */
export default function Sculpture({ variant, preview }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const layer = variant === 'hero' ? ref.current!.parentElement! : ref.current!
    const section = layer.closest('section')!
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)')
    let frame = 0
    let x = 0, y = 0, targetX = 0, targetY = 0, last = 0
    const render = (time: number) => {
      const dt = Math.min(42, time - last)
      last = time
      const follow = 1 - Math.exp(-dt / 105)
      x += (targetX - x) * follow
      y += (targetY - y) * follow
      layer.style.setProperty('--x', x.toFixed(4))
      layer.style.setProperty('--y', y.toFixed(4))
      frame = Math.abs(x - targetX) + Math.abs(y - targetY) > .001 ? requestAnimationFrame(render) : 0
    }
    const move = (event: PointerEvent) => {
      if (!motion.matches) return
      const bounds = section.getBoundingClientRect()
      targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1
      targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1
      if (!frame) frame = requestAnimationFrame(render)
    }
    const reset = () => {
      targetX = targetY = 0
      if (!frame) frame = requestAnimationFrame(render)
    }
    section.addEventListener('pointermove', move)
    section.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
    return () => {
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
    }
  }, [variant])

  const hero = variant === 'hero'
  const glass = (
    <Image alt="" src={hero ? '/objects/orbit.webp' : '/objects/monogramm.webp'}
      width={1440} height={1440} unoptimized preload={hero} fetchPriority={hero ? 'high' : 'auto'}
      decoding={hero ? 'sync' : 'async'} placeholder={preview} draggable={false} />
  )
  return (
    <>
      <div ref={ref} aria-hidden="true" className={hero ? s.orbit : s.monogram}>{glass}</div>
      {hero && <div aria-hidden="true" className={`${s.orbit} ${s.front}`}>{glass}</div>}
    </>
  )
}
