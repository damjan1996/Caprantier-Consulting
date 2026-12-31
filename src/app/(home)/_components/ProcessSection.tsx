'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { homeProcessSteps } from '@/content/home'
import ProcessModel from './ProcessModel'
import s from './process.module.css'

const stepNumber = (index: number) => String(index + 1).padStart(2, '0')

export default function ProcessSection({ preview }: { preview: `data:image/${string}` }) {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const steps = Array.from(list.current?.children ?? [])
    const model = stage.current
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let observer: IntersectionObserver | undefined

    function selectAnchor() {
      const index = steps.findIndex(step => '#' + step.id === location.hash)
      if (index >= 0) setActive(index)
    }

    function observeSteps() {
      observer?.disconnect()
      // Nur ein mitlaufendes Modell folgt der Leseposition. In der gestapelten
      // Ansicht gilt die manuelle Wahl auch beim Lesen der weiteren Schritte.
      if (!desktop.matches || !model || getComputedStyle(model).position !== 'sticky') return

      const middle = Math.floor(document.documentElement.clientHeight / 2)
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting)
        if (current) setActive(steps.indexOf(current.target))
      }, { rootMargin: `-${middle}px 0px -${middle - 1}px 0px` })
      for (const step of steps) observer.observe(step)
    }

    selectAnchor()
    observeSteps()
    window.addEventListener('hashchange', selectAnchor)
    window.addEventListener('resize', observeSteps)
    desktop.addEventListener('change', observeSteps)
    return () => {
      observer?.disconnect()
      window.removeEventListener('hashchange', selectAnchor)
      window.removeEventListener('resize', observeSteps)
      desktop.removeEventListener('change', observeSteps)
    }
  }, [])

  return (
    <section id="prozess" className={s.process} aria-labelledby="process-title">
      <div className={s.wrap}>
        <div id="ablauf" className={s.intro}>
          <div>
            <p className={s.label}>Zusammenarbeit</p>
            <h2 id="process-title">Von der offenen Stelle <span>zum <em>Gespräch.</em></span></h2>
          </div>
          <div>
            <p className={s.lead}>
              Nico klärt, ob der Arbeitgeber Ihre Kandidatenvorschläge prüfen möchte und offen dafür ist,
              Ihnen den gesamten Recruiting-Prozess zu übertragen. Den Auftrag besprechen Sie selbst.
            </p>
            <Link className={s.more} href="/leistungen">
              Leistungen und Modelle <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={s.story}>
          <div className={s.stage} ref={stage}>
            <div className={s.model} id="prozess-modell">
              <ProcessModel step={active} preview={preview} />
            </div>
            <div className={s.controls} role="group" aria-label="Schritt im Modell anzeigen">
              <div className={s.numbers}>
                <span
                  aria-hidden="true"
                  className={s.disc}
                  style={{ transform: `translateX(${active * 100}%)` }}
                />
                {homeProcessSteps.map(({ title }, i) => (
                  <button
                    key={title}
                    type="button"
                    aria-label={`${stepNumber(i)} ${title}`}
                    aria-controls="prozess-modell"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    {stepNumber(i)}
                  </button>
                ))}
              </div>
              <span className={s.caption} aria-hidden="true">{homeProcessSteps[active].title}</span>
            </div>
          </div>
          <ol className={s.steps} ref={list} role="list">
            {homeProcessSteps.map(({ phase, effort, title, description }, i) => (
              <li key={title} id={'schritt-' + (i + 1)} data-scroll-step="" data-active={active === i}>
                <div className={s.heading}>
                  <span className={s.index} aria-hidden="true">{stepNumber(i)}</span>
                  <button
                    className={s.select}
                    type="button"
                    aria-label={`${stepNumber(i)} ${title} im Modell anzeigen`}
                    aria-controls="prozess-modell"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    {stepNumber(i)}
                  </button>
                  <div>
                    <p className={s.meta}>{phase} <span aria-hidden="true">·</span> {effort}</p>
                    <h3>{title}</h3>
                  </div>
                </div>
                <p className={s.description}>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
