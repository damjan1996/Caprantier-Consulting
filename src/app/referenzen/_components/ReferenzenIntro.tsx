import Breadcrumbs from '@/components/ui/Breadcrumbs'
import styles from './referenzen.module.css'

export default function ReferenzenIntro() {
  return (
    <section id="einstieg" className={styles.intro} aria-labelledby="intro-title">
      <Breadcrumbs items={[{ label: 'Referenzen' }]} />
      <div className={styles.heading}>
        <h1 id="intro-title">Referenzen aus der <em>Personalvermittlung.</em></h1>
        <p>
          Wir vereinbaren für Personalvermittler Erstgespräche mit Arbeitgebern,
          die offene Stellen in Festanstellung besetzen möchten.
        </p>
      </div>
    </section>
  )
}
