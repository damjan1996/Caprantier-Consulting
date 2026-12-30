'use client'

import { GESPRAECHSDAUER } from '@/content/erstgespraech'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCalendly } from '@/components/calendly/CalendlyProvider'

export default function CTA() {
  const { openCalendly, onHover } = useCalendly()

  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4">
              Erstgespräch
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.15]">
              Welche Stellen können Sie{' '}
              <span className="text-primary">besetzen</span>?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Wir besprechen, welche Fachkräfte Sie in Festanstellung vermitteln und welche
              Arbeitgeber wir in Ihrer Region für Sie anrufen können.
            </p>
          </div>

          <div>
            <div className="flex flex-col items-center gap-6">
              <Button
                size="lg"
                onClick={() => openCalendly()}
                onMouseEnter={onHover}
                className="group text-lg md:text-xl px-8 md:px-10 py-6 md:py-8"
              >
                Erstgespräch buchen
                <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>

              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-green-600" /> Unverbindlich & kostenlos
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-green-600" /> {GESPRAECHSDAUER} Minuten
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-green-600" /> Direkt mit dem Gründer
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
