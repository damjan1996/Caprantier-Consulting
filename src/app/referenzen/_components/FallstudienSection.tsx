import { ArrowUpRight } from 'lucide-react'
import { referenzen } from '@/content/case-studies'
import { inlineImage } from '@/lib/inline-image'
import styles from './referenzen.module.css'

const { jungwild, jukeTalents } = referenzen

function Website({ name, href }: { name: string, href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} – Website in neuem Tab öffnen`}
      className={styles.website}
    >
      {new URL(href).hostname} <ArrowUpRight size={17} aria-hidden />
    </a>
  )
}

export default function FallstudienSection() {
  const { anzahl, zeitraum } = jungwild.ergebnis

  return (
    <section id="faelle" aria-label="Kunden" className={styles.customers}>
      <article id="jungwild" className={styles.jungwild} aria-labelledby="jungwild-title">
        <div className={styles.brand}>
          <h2 id="jungwild-title">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={inlineImage(`public/logo/${jungwild.src}`)} alt={jungwild.name} width={148} height={37} />
          </h2>
          <Website {...jungwild} />
        </div>
        <p className={styles.result}>
          <strong>{anzahl}</strong>{' '}
          Erstgespräche {zeitraum} für {jungwild.name} vereinbart.
        </p>
      </article>
      <article id="juke-talents" className={styles.juke} aria-labelledby="juke-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={inlineImage(`public/logo/${jukeTalents.src}`)} alt="" width={92} height={136} />
        <div>
          <h2 id="juke-title">{jukeTalents.name}</h2>
          <Website {...jukeTalents} />
        </div>
      </article>
    </section>
  )
}
