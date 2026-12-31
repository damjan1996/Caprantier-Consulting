import { inlineImage } from '@/lib/inline-image'
import Sculpture from './Sculpture'

export default function ClosingArtwork() {
  return <Sculpture variant="end" preview={inlineImage('src/assets/previews/monogramm.webp')} />
}
