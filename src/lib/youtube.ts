/**
 * Freigegebene Videos von https://www.youtube.com/@nico_carpantier/videos.
 * Neue Beiträge erst nach Prüfung im Tab „Videos“ eintragen, neueste zuerst.
 * Auch kurze Beiträge können dort reguläre Videos sein. Der gemischte Feed
 * enthält dagegen Shorts und lässt ältere Videos nach 15 Einträgen weg.
 */
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@nico_carpantier/videos'

export type YouTubeVideo = {
  id: string
  title: string
  description: string
  published: string
  durationSeconds: number
}

export const HOMEPAGE_VIDEO: YouTubeVideo = {
  id: 'LevIt3mHrng',
  title: 'Wenn im Tagesgeschäft die Akquise liegen bleibt',
  description:
    'Was passiert mit den nächsten Aufträgen, wenn sich der Vertrieb nur um bestehende Kunden kümmert?',
  published: '2026-09-05T13:16:38Z',
  durationSeconds: 329,
}

// Titel und Beschreibungen sind redaktionell formuliert. Datum und Laufzeit
// stammen aus den öffentlichen Metadaten der jeweiligen YouTube-Seite.
const VIDEOS: readonly YouTubeVideo[] = [
  {
    id: 'bhajb9-clMI',
    title: 'Was kostet eine eigene Stelle für die Akquise?',
    description:
      'Welche Kosten entstehen neben dem Gehalt? Nico Carpantier erklärt, wann sich eine Einstellung lohnt und was Sie vorab im Vertrieb prüfen können.',
    published: '2026-09-09T14:37:12Z',
    durationSeconds: 323,
  },
  HOMEPAGE_VIDEO,
  {
    id: '1TmMX5NhT30',
    title: 'Neukunden gewinnen, wenn Empfehlungen ausbleiben',
    description:
      'Wie können Sie selbst den Kontakt zu passenden Unternehmen aufnehmen, wenn Ihre bisherigen Kunden Sie seltener weiterempfehlen?',
    published: '2026-09-04T15:50:02Z',
    durationSeconds: 282,
  },
  {
    id: 'VCdsAIJY_JU',
    title: 'Ein Angebot, zwei Gesprächseinstiege',
    description:
      'Nico Carpantier spielt zwei Anrufe vor. Hören Sie, wie sich das Gespräch verändert, wenn er vor der Vorstellung seines Angebots um Erlaubnis bittet.',
    published: '2026-08-31T17:30:10Z',
    durationSeconds: 100,
  },
  {
    id: 'SDBkYKZVAcg',
    title: 'Viele Anrufe, wenige Termine. Woran liegt es?',
    description:
      'Von der Adressliste bis zum Umgang mit Einwänden geht Nico Carpantier sieben mögliche Ursachen für ausbleibende Termine durch.',
    published: '2026-08-29T12:00:14Z',
    durationSeconds: 321,
  },
  {
    id: 'FHfhaN-SG3Q',
    title: 'Akquise bei vollen Auftragsbüchern',
    description:
      'Warum lohnt es sich, den Kontakt zu möglichen Kunden zu halten, auch wenn Ihr Team gerade ausgelastet ist?',
    published: '2026-08-14T18:00:11Z',
    durationSeconds: 470,
  },
  {
    id: 'fiuKIKnt4mQ',
    title: 'Die ersten fünf Sekunden am Telefon',
    description:
      'Wie wirken Sprechtempo und Tonfall auf den Gesprächspartner? Mit einem Stimmtest können Sie Ihren eigenen Einstieg überprüfen.',
    published: '2026-08-14T17:30:25Z',
    durationSeconds: 581,
  },
  {
    id: 'pf7yi2Mcjrk',
    title: 'Wie läuft die externe Telefonakquise ab?',
    description:
      'Nico Carpantier zeigt, wie die Agentur passende Unternehmen auswählt, das Interesse am Telefon prüft und Termine für Ihren Vertrieb vereinbart.',
    published: '2026-08-14T16:45:32Z',
    durationSeconds: 102,
  },
]

export function getVideos(limit?: number): YouTubeVideo[] {
  return VIDEOS.slice(0, limit)
}

export function isCatalogVideoId(id: string): boolean {
  return VIDEOS.some((video) => video.id === id)
}

export function formatVideoDate(published: string): string {
  return new Date(published).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  })
}

export function formatVideoDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function thumbnailPath(id: string): string {
  return `/api/youtube/thumbnail/${id}`
}
