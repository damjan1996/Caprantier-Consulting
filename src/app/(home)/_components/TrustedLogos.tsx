import type { CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from '@/components/ui/IntentLink'
import { referenzen } from '@/content/case-studies'
import { inlineImage } from '@/lib/inline-image'
import styles from './logos.module.css'

type Logo = {
  name: string
  src: string
  href: string
  width: number
  height: number
  className?: string
}

const { jungwild, jukeTalents } = referenzen
const weitereKunden: Logo[] = [
  { name: 'Lixt AG', src: 'lixt.svg', href: 'https://www.lixt.ch', width: 86, height: 33, className: styles.lixt },
  { name: 'Syntriq', src: 'syntriq-inline.webp', href: 'https://syntriq.de', width: 126, height: 37 },
  { name: 'SMYCO', src: 'smyco.svg', href: 'https://www.smyco.de', width: 113, height: 27, className: styles.smyco },
  {
    name: 'Roth & Gutenkunst',
    src: 'roth-gutenkunst-inline.webp',
    href: 'https://roth-gutenkunst.de',
    width: 145,
    height: 41,
  },
]

// Alle Marken sind im ersten HTML enthalten und benötigen keine Fremdabrufe.
function LogoLink({ name, src, href, width, height, className }: Logo) {
  return (
    <a
      className={styles.brand}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name + ' – Website in neuem Tab öffnen'}
      style={{ '--width': width } as CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={inlineImage(`public/logo/${src}`)} alt={name} width={width} height={height} decoding="sync" className={className} />
      <ArrowUpRight aria-hidden size={16} />
    </a>
  )
}

export default function TrustedLogos() {
  const { anzahl, zeitraum } = jungwild.ergebnis
  return (
    <section className={styles.logos} aria-label="Kunden">
      <div className={styles.inner}>
        <div className={styles.featured}>
          <div className={styles.jungwild}>
            <LogoLink {...jungwild} width={148} height={37} />
            <p className={styles.result}>
              <strong>{anzahl}</strong>{' '}
              <span>Erstgespräche {zeitraum} <span>für {jungwild.name} vereinbart.</span></span>
            </p>
          </div>
          <div className={styles.juke}>
            <LogoLink {...jukeTalents} width={47} height={70} />
            <p>{jukeTalents.name}</p>
          </div>
        </div>
        <div className={styles.others}>
          <p>Weitere Kunden</p>
          <div className={styles.marks}>
            {weitereKunden.map(logo => <LogoLink key={logo.name} {...logo} />)}
          </div>
          <Link className={styles.references} href="/referenzen">
            Referenzen ansehen <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
