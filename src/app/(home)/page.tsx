import localFont from 'next/font/local'
import HeroScene from './_components/HeroScene'
import TrustedLogos from './_components/TrustedLogos'
import UmsatzSection from './_components/UmsatzSection'
import ProcessSection from './_components/ProcessSection'
import FitSection from './_components/FitSection'
import FounderSection from './_components/FounderSection'
import FaqSection from './_components/FaqSection'
import ClosingCta from './_components/ClosingCta'
import MobileCtaBar from './_components/MobileCtaBar'
import { inlineImage } from '@/lib/inline-image'
import { generateHowToSchema, generateHomepageFAQSchema, generateHomepageVideoSchema } from '@/lib/schemas'
import styles from './_components/home.module.css'

const serif = localFont({
  src: '../fonts/source-serif-4-italic.woff2',
  variable: '--font-editorial',
  weight: '500',
  style: 'italic',
  display: 'optional',
  adjustFontFallback: false,
})

export default function Home() {
  const schemas = [generateHowToSchema(), generateHomepageFAQSchema(), generateHomepageVideoSchema()]
  return (
    <div className={serif.variable + ' ' + styles.page}>
      {/* Bei gestückeltem HTML kann der Text schon vor dem eingebetteten Bild
          ankommen. Der erste Paint soll nur bis zu diesem Tag warten. */}
      <link rel="expect" href="#hero-portrait" blocking="render" />
      <HeroScene />
      <div className={styles.bookingRange}>
        <TrustedLogos />
        <UmsatzSection />
        <ProcessSection preview={inlineImage('src/assets/previews/phase-0.webp')} />
        <FitSection />
        <FounderSection />
        <FaqSection />
        <MobileCtaBar />
      </div>
      <ClosingCta />
      {schemas.map(schema => (
        <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </div>
  )
}
