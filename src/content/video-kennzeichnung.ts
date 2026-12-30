/** Hier nur Videos aus dem Website-Katalog mit bestätigter KI-Stimme eintragen. */
const KI_STIMME_VIDEO_IDS: ReadonlySet<string> = new Set<string>()

export const KI_STIMME_HINWEIS =
  'Die Stimme in diesem Video ist ein KI-Klon der Stimme von Nico Carpantier.'

export function hatKiStimme(videoId: string): boolean {
  return KI_STIMME_VIDEO_IDS.has(videoId)
}

/**
 * Hinweis für eine Gruppe von Videos, etwa die Kacheln auf `/wissen`.
 * `null`, wenn keines der Videos eine KI-Stimme hat.
 */
export function kiStimmeHinweisFuer(videoIds: string[]): string | null {
  const betroffen = videoIds.filter(hatKiStimme).length
  if (betroffen === 0) return null
  if (betroffen === videoIds.length) {
    return 'In diesen Videos ist die Stimme ein KI-Klon der Stimme von Nico Carpantier.'
  }
  return 'In einigen dieser Videos ist die Stimme ein KI-Klon der Stimme von Nico Carpantier. Die Videoseite nennt sie einzeln.'
}
