import { readFileSync } from 'node:fs'
import { extname, join } from 'node:path'

/**
 * Lokale Bilddaten für das statische HTML. Neben Marken und kleinen Vorschauen
 * ist das Porträt im Einstieg bereits in voller Auflösung enthalten.
 */
export function inlineImage(file: `public/logo/${string}` | `src/assets/previews/${string}.${'webp' | 'png'}`): `data:image/${string}` {
  const format = extname(file).slice(1)
  const data = readFileSync(join(process.cwd(), file)).toString('base64')
  return `data:image/${format === 'svg' ? 'svg+xml' : format};base64,${data}`
}
