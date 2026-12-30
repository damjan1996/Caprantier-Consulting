import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import styles from './referenzen.module.css'

export default function PruefenSection() {
  return (
    <section className={styles.context} aria-labelledby="pruefen-title">
      <h2 id="pruefen-title">Vom Erstgespräch zum Suchauftrag</h2>
      <div>
        <p>
          Für Jungwild haben wir die vereinbarten Termine gezählt. Ob daraus ein Suchauftrag
          wird, entscheidet der Arbeitgeber im Austausch mit dem Personalvermittler.
        </p>
        <p>
          Wann soll die Stelle besetzt sein? Welche Erfahrung ist unverzichtbar?
          Wer entscheidet über die Einstellung? Das klären Sie im Erstgespräch mit dem Arbeitgeber.
        </p>
        <Link href="/leistungen" className={styles.more}>
          So vereinbaren wir Termine <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  )
}
