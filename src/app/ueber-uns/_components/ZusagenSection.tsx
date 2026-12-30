import Link from 'next/link'
import styles from './ueber-uns.module.css'

const ZUSAGEN = [
  {
    titel: 'Ihre Bestandskunden bleiben außen vor.',
    text: 'Im Kick-off legen Sie mit mir fest, welche Arbeitgeber ich ansprechen darf. Ihre Bestandskunden und die Firmen, mit denen Sie bereits verhandeln, kommen auf eine Sperrliste.',
    probe: 'Sie können auch einzelne Unternehmen ausschließen.',
  },
  {
    titel: 'Sie geben die Ansprache frei.',
    text: 'Ich melde mich mit Ihrem Firmennamen. Vor dem ersten Anruf prüfen Sie die Auswahl der Arbeitgeber und den Gesprächseinstieg.',
    probe: 'Sie bestimmen mit, wie ich Ihre Personalvermittlung vorstelle.',
  },
  {
    titel: 'Ich kläre den Bedarf vor dem Termin.',
    text: 'Ich kläre, ob der Entscheider fest einstellt und für Ihre Kandidatenvorschläge offen ist. Ich frage auch, ob er sich vorstellen kann, Ihnen den gesamten Recruiting-Prozess anzuvertrauen.',
    probe: 'Sie erhalten seine Kontaktdaten und eine Gesprächsnotiz.',
  },
  {
    titel: 'Sie erfahren auch von Absagen.',
    text: 'Ist die Stelle bereits besetzt oder arbeitet der Arbeitgeber nur mit festen Partnern? Ich halte den Grund fest, wenn der Ansprechpartner ihn nennt.',
    probe: 'Sie können mit mir die Auswahl der Arbeitgeber anpassen.',
  },
]

export default function ZusagenSection() {
  return (
    <section id="zusagen" className={styles.section} aria-labelledby="zusagen-title">
      <div className={styles.zusagenHead}>
        <div className={styles.eyebrow}>
          Meine Zusagen
        </div>

        <h2
          id="zusagen-title"
          className={styles.h2}
        >
          So vertrete ich Ihre Personalvermittlung am Telefon.
        </h2>

        <p className={styles.lead}>
          Vor dem ersten Anruf besprechen wir, wie ich Ihre Spezialisierung erkläre
          und welche Stellen Sie übernehmen möchten.
        </p>
      </div>

      <div className={styles.zusagenGrid}>
        {ZUSAGEN.map((zusage, index) => (
          <article
            key={zusage.titel}
            className={styles.zusageCard}
          >
            <div className={styles.zusageBody}>
              <span className={styles.zusageNr} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.zusageTitel}>{zusage.titel}</h3>
              <p className={styles.zusageText}>{zusage.text}</p>
            </div>

            <div className={styles.zusageProbe}>
              <span className={styles.zusageProbeLabel}>Für Sie</span>
              <span className={styles.zusageProbeText}>{zusage.probe}</span>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.zusagenFoot}>
        <Link href="/leistungen" className={styles.textLink}>
          Was wir übernehmen
        </Link>
        {/* Bis zum 01.10.2026 direkt auf den YouTube-Kanal. Die Videoseite
            zeigt dieselben Videos erst nach Einwilligung, verweist selbst auf
            den Kanal — und hatte aus Seiteninhalten nur zwei Verweise. */}
        <Link href="/wissen/videos" className={`${styles.textLink} ${styles.textLinkMuted}`}>
          Videos zur Telefonakquise
        </Link>
      </div>
    </section>
  )
}
