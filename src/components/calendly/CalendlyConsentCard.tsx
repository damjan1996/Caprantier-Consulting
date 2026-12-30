'use client'

import ConsentDialog from '@/components/ui/ConsentDialog'
import { businessInfo } from '@/content/local-seo'
import Link from 'next/link'
import { CalendarClock, ExternalLink, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'

/**
 * Zwischenkarte vor dem Laden des Calendly-Buchungsfensters.
 *
 * Calendly wird von der Calendly LLC in den USA betrieben. Sobald das
 * Buchungsfenster geladen wird, erfährt Calendly die IP-Adresse des Besuchers
 * und setzt eigene Cookies. Beides darf nicht ungefragt passieren
 * (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG, Art. 44 ff. DSGVO für die
 * Übermittlung in ein Drittland).
 *
 * Deshalb dieser Zwischenschritt: Der erste Klick öffnet nur diese Karte, erst
 * der zweite lädt Calendly. Wer das nicht möchte, bekommt hier den gleichwertigen
 * Weg per E-Mail angeboten — sonst wäre die Einwilligung nicht freiwillig.
 */

const CONTACT_EMAIL = businessInfo.email

type CalendlyConsentCardProps = {
  onAccept: () => void
  onDismiss: () => void
}

export default function CalendlyConsentCard({ onAccept, onDismiss }: CalendlyConsentCardProps) {
  return (
    <ConsentDialog titleId="calendly-consent-title" onDismiss={onDismiss}>
      <div className="mb-2 inline-flex sm:mb-4 h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
        <CalendarClock className="h-5 w-5 text-primary" aria-hidden="true" />
      </div>

      <h2
        id="calendly-consent-title"
        className="mb-3 text-xl font-bold text-foreground md:text-2xl"
      >
        Termin über Calendly buchen
      </h2>

      <div className="space-y-3 text-sm leading-normal sm:leading-relaxed text-muted-foreground">
        <p>
          Für die Terminbuchung laden wir ein Fenster des Anbieters Calendly LLC, 271 17th St
          NW, Atlanta, GA 30363, USA. Dabei wird Ihre IP-Adresse an Calendly übertragen, es
          werden Cookies gesetzt und Ihre Daten werden in den USA verarbeitet.
        </p>
        <p>
          Das geschieht erst, wenn Sie unten zustimmen. Ihre Zustimmung gilt für diesen Besuch
          und ist jederzeit widerrufbar. Einzelheiten stehen in unserer{' '}
          <Link href="/datenschutz" className="text-primary hover:underline">
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:gap-3">
        <Button onClick={onAccept} className="gap-2">
          Weiter zu Calendly
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Button>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Terminanfrage')}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-3 py-3 sm:px-6 text-base font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-muted"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Stattdessen per E-Mail
        </a>
      </div>
    </ConsentDialog>
  )
}
