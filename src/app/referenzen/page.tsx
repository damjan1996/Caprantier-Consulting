import localFont from 'next/font/local'
import { businessInfo } from '@/content/local-seo'
import { generateBreadcrumbSchema } from '@/lib/schemas'
import ReferenzenIntro from './_components/ReferenzenIntro'
import FallstudienSection from './_components/FallstudienSection'
import PruefenSection from './_components/PruefenSection'
import AbschlussSection from './_components/AbschlussSection'
import styles from './_components/referenzen.module.css'

const serif = localFont({
  src: '../fonts/source-serif-4-italic.woff2',
  variable: '--font-editorial',
  weight: '500',
  style: 'italic',
  display: 'optional',
  adjustFontFallback: false,
})

export default function ReferenzenPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: businessInfo.website },
    { name: 'Referenzen', url: `${businessInfo.website}/referenzen` },
  ])

  return (
    <div className={serif.variable + ' ' + styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ReferenzenIntro />
      <FallstudienSection />
      <PruefenSection />
      <AbschlussSection />
    </div>
  )
}
