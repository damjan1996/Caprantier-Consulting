import BookingButton from '@/components/calendly/BookingButton'
import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { businessInfo } from '@/content/local-seo'
import styles from './referenzen.module.css'

export default function AbschlussSection() {
  return (
    <section id="termin" className={styles.closing} aria-labelledby="termin-title">
      <div className={styles.closingInner}>
        <h2 id="termin-title">Welche Arbeitgeber möchten Sie <em>erreichen?</em></h2>
        <div>
          <p>
            Erzählen Sie uns, welche Stellen Sie vermitteln und in welcher Region.
            In {GESPRAECHSDAUER}&nbsp;Minuten besprechen wir, welche Arbeitgeber dafür infrage kommen.
          </p>
          <div className={styles.actions}>
            <BookingButton />
            <a href={`mailto:${businessInfo.emailGeneral}`}>{businessInfo.emailGeneral}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
