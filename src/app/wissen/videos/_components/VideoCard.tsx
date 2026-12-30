import { ExternalLink, Sparkles } from 'lucide-react'
import { formatVideoDate, formatVideoDuration, type YouTubeVideo } from '@/lib/youtube'
import LiteYouTube from '@/components/ui/LiteYouTube'
import { KI_STIMME_HINWEIS, hatKiStimme } from '@/content/video-kennzeichnung'

type VideoCardProps = {
  video: YouTubeVideo
  priority?: boolean
}

export default function VideoCard({ video, priority = false }: VideoCardProps) {
  return (
    <article id={`video-${video.id}`} className="flex flex-col">
      <LiteYouTube id={video.id} title={video.title} priority={priority} />

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-sm text-muted-foreground">
          <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
          {' · '}{formatVideoDuration(video.durationSeconds)} Min.
        </p>

        <h2 className="mt-2 text-lg font-bold leading-snug text-foreground md:text-xl">
          {video.title}
        </h2>

        {hatKiStimme(video.id) && (
          <p className="mt-2 inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            {KI_STIMME_HINWEIS}
          </p>
        )}

        <p className="mt-2 mb-4 text-sm leading-relaxed text-muted-foreground">{video.description}</p>

        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          aria-label={`„${video.title}“ bei YouTube ansehen`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-primary hover:underline"
        >
          Bei YouTube ansehen
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
