import { readFileSync } from 'node:fs'
import { extname, join } from 'node:path'

/**
 * Nur lokale Assets beim statischen Seitenbau. Die 256px-Vorschauen stammen
 * aus der Next-Bildoptimierung der Originale (WebP, Qualität 75). Sie zeigen
 * bis zur Dekodierung des großen Bildes bereits denselben Bildausschnitt.
 */
export function inlineImage(file: `public/logo/${string}` | `src/assets/previews/${string}.${'webp' | 'png'}`): `data:image/${string}` {
  const format = extname(file).slice(1)
  const data = readFileSync(join(process.cwd(), file)).toString('base64')
  return `data:image/${format === 'svg' ? 'svg+xml' : format};base64,${data}`
}
