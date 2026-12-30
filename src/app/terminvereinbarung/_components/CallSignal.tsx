import s from './call.module.css'

// Die Endpunkte aller Fäden bleiben fest. Die Bögen dazwischen folgen
// der gewählten Antwort und lassen sich auch mitten im Wechsel umlenken.
function strand(t: number, variant: number) {
  const phase = t * Math.PI
  const z = Math.sin(phase)
  const y = Math.cos(phase)
  const crest = [1, 0.48, 0.18][variant]
  const echo = [0.85, 1.55, 0.14][variant]
  const points = [
    [0, 150],
    [178 + 48 * y, 150 + 30 * z],
    [313 + 52 * z, 150 - 62 * Math.sin(phase + 0.85)],
    [463 + 66 * y, 150 + 113 * crest * Math.sin(phase + 1.55)],
    [620 + 56 * z, 150 - 134 * crest * Math.sin(phase + 2.45)],
    [771 + 45 * y, 150 + 69 * echo * Math.sin(phase + 3.2)],
    [1000, 150],
  ]

  let path = 'M0 150'
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    const span = (x1 - x0) * 0.43
    path += 'C' + [x0 + span, y0, x1 - span, y1, x1, y1].map(Math.round).join(' ')
  }
  return path
}

export default function CallSignal({ variant }: { variant: number }) {
  return (
    <div className={s.wave} aria-hidden>
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" focusable="false">
        <defs>
          <linearGradient id="call-blue">
            <stop stopColor="#1548d6" stopOpacity="0" />
            <stop offset=".27" stopColor="#0b45ff" />
            <stop offset=".48" stopColor="#5daaff" />
            <stop offset=".62" stopColor="#0047ff" />
            <stop offset=".8" stopColor="#289cff" />
            <stop offset="1" stopColor="#184cef" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="call-white">
            <stop stopColor="#1548d6" stopOpacity="0" />
            <stop offset=".33" stopColor="#48a9ff" />
            <stop offset=".48" stopColor="#126eff" />
            <stop offset=".61" stopColor="#f1fdff" />
            <stop offset=".79" stopColor="#669bff" />
            <stop offset="1" stopColor="#1548d6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#call-blue)" strokeWidth="1.15">
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              d={strand(i / 30 - 1, variant)}
              stroke={i >= 30 ? 'url(#call-white)' : undefined}
              strokeOpacity={i >= 30 ? 1 : 0.6}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
