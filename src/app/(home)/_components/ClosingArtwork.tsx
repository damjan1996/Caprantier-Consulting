import { inlineImage } from '@/lib/inline-image'
import Sculpture from './Sculpture'

export default function ClosingArtwork() {
  return <Sculpture preview={inlineImage('src/assets/previews/monogramm.webp')} />
}
