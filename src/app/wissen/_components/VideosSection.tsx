import Image from 'next/image'
import Link from 'next/link'
import { formatVideoDate, formatVideoDuration, thumbnailPath, type YouTubeVideo } from '@/lib/youtube'
import { kiStimmeHinweisFuer } from '@/content/video-kennzeichnung'
import styles from './wissen.module.css'

/** Die Vorschau bleibt lokal. Erst auf der Videoseite kann der Besucher YouTube zulassen. */
export default function VideosSection({ videos }: { videos: YouTubeVideo[] }) {
  const hinweis = kiStimmeHinweisFuer(videos.map((video) => video.id))

  return (
    <section id="videos" className={styles.section} aria-labelledby="videos-title">
      <div className={styles.listHead}>
        <div className={styles.eyebrow}>Videos</div>
        <h2 id="videos-title" className={styles.h2}>
          Wie bleibt Zeit für die Akquise?
        </h2>
        <p className={styles.lead}>
          Nico Carpantier erklärt, wann sich eine eigene Stelle für die Akquise lohnt und wie
          Sie auch ohne Empfehlungen neue Kunden ansprechen. YouTube lädt erst mit Ihrer Zustimmung.
        </p>
        {hinweis && <p className={styles.lead}>{hinweis}</p>}
      </div>

      <div className={styles.videoGrid}>
        {videos.map((video) => (
          <Link key={video.id} href={`/wissen/videos#video-${video.id}`} className={styles.videoCard}>
            <span className={styles.videoBild}>
              <Image
                src={thumbnailPath(video.id)}
                alt=""
                width={480}
                height={360}
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px"
              />
            </span>
            <h3 className={styles.videoTitel}>{video.title}</h3>
            <span className={styles.videoDatum}>
              <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
              {' · '}{formatVideoDuration(video.durationSeconds)} Min.
            </span>
          </Link>
        ))}
      </div>

      <div className={styles.listFoot}>
        <Link href="/wissen/videos" className={styles.textLink}>
          Alle Videos
        </Link>
      </div>
    </section>
  )
}
