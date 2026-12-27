type TransitionProps = {
  seed: number
  flip?: boolean
  shift?: number
  className?: string
}

type Point = [number, number]

type RibbonConfig = {
  y: number
  amp: number
  freq: number
  thick: number
  thickVar: number
  jitter: number
  points: number
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function curveSegments(points: Point[]) {
  let d = ''
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

function ribbonPath(seed: number, cfg: RibbonConfig) {
  const rand = mulberry32(seed)
  const phaseA = rand() * Math.PI * 2
  const phaseB = rand() * Math.PI * 2
  const phaseC = rand() * Math.PI * 2
  const top: Point[] = []
  const bottom: Point[] = []

  for (let i = 0; i < cfg.points; i += 1) {
    const t = i / (cfg.points - 1)
    const x = t * 1440
    const wave =
      Math.sin(t * Math.PI * cfg.freq + phaseA) * cfg.amp +
      Math.sin(t * Math.PI * (cfg.freq * 1.9) + phaseB) * cfg.amp * 0.45
    const y = cfg.y + wave + (rand() - 0.5) * cfg.jitter
    const bulge = Math.pow(Math.sin(t * Math.PI * 2.3 + phaseC) * 0.5 + 0.5, 1.4)
    const thick = cfg.thick + bulge * cfg.thickVar + (rand() - 0.5) * 3
    top.push([x, Math.max(18, y - thick / 2)])
    bottom.push([x, Math.min(142, y + thick / 2)])
  }

  const reverseBottom = [...bottom].reverse()
  return (
    `M${top[0][0].toFixed(1)},${top[0][1].toFixed(1)}` +
    curveSegments(top) +
    ` L${reverseBottom[0][0].toFixed(1)},${reverseBottom[0][1].toFixed(1)}` +
    curveSegments(reverseBottom) +
    ' Z'
  )
}

export function Transition({ seed, flip = false, shift = 0, className = '' }: TransitionProps) {
  const pale = ribbonPath(seed, {
    y: 66,
    amp: 18,
    freq: 1.15 + (seed % 3) * 0.12,
    thick: 12,
    thickVar: 26,
    jitter: 10,
    points: 6 + (seed % 2),
  })
  const red = ribbonPath(seed * 7 + 113, {
    y: 88,
    amp: 15,
    freq: 1.35 + (seed % 4) * 0.1,
    thick: 8,
    thickVar: 20,
    jitter: 9,
    points: 6 + ((seed + 1) % 2),
  })

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px] overflow-hidden sm:h-[130px] ${className}`}
      style={shift ? { transform: `translateY(${shift}px)` } : undefined}
    >
      <div className={`relative h-full w-full ${flip ? '-scale-x-100' : ''}`}>
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="wave-layer wave-0 text-lemonade opacity-75"
        >
          <path d={pale} fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="wave-layer wave-1 text-punchy"
        >
          <path d={red} fill="currentColor" />
        </svg>
      </div>
    </div>
  )
}
