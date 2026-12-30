'use client'

import { useEffect, useState } from 'react'
import styles from './basis.module.css'

export type RailSection = { id: string; label: string }

/** Sprungmarken nur dort, wo neben dem Inhalt genug Platz ist. */
export default function SectionRail({ sections }: { sections: readonly RailSection[] }) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1540px) and (min-height: 620px)')
    const targets = sections.map(item => document.getElementById(item.id))
    const update = () => {
      const line = window.innerHeight * 0.4
      const current = targets.findLast(target => target && target.getBoundingClientRect().top <= line)
      setActive(window.scrollY > window.innerHeight * 0.6 ? current?.id ?? '' : '')
    }
    const configure = () => {
      window.removeEventListener('scroll', update)
      if (!wide.matches) return
      window.addEventListener('scroll', update, { passive: true })
      update()
    }
    configure()
    wide.addEventListener('change', configure)
    return () => {
      wide.removeEventListener('change', configure)
      window.removeEventListener('scroll', update)
    }
  }, [sections])

  return (
    <nav hidden={!active} className={styles.rail} aria-label="Abschnitte dieser Seite">
      <ol className={styles.railList}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={'#' + id} className={styles.railItem} aria-current={id === active ? 'location' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
