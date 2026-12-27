import { content, regions as regionNames } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

const hub = { x: 470, y: 220 }

const ports: { name: string; x: number; y: number; labelX?: number; labelY?: number; anchor?: 'start' | 'end' | 'middle' }[] = [
  { name: 'Bontang', x: 492, y: 112, labelY: 102, anchor: 'middle' },
  { name: 'Muara Berau', x: 548, y: 168, anchor: 'start' },
  { name: 'Senipah', x: 474, y: 316, labelX: 490, anchor: 'start' },
  { name: 'Banjarmasin', x: 340, y: 420, labelY: 448, anchor: 'middle' },
  { name: 'Majene', x: 648, y: 300, labelX: 634, anchor: 'end' },
  { name: 'Parepare', x: 684, y: 376, labelX: 670, anchor: 'end' },
  { name: 'Kendari', x: 806, y: 420, labelX: 822, anchor: 'start' },
  { name: 'Semarang', x: 436, y: 528, labelY: 548, anchor: 'middle' },
]

export function RouteMap() {
  const copy = content.route

  return (
    <section id="rute" className="relative py-5 md:py-6">
      <div className="shell">
        <div className="card-dark on-dark">
          <SectionHeading
            tone="dark"
            kicker={copy.kicker}
            title={copy.title}
            titleAccent={copy.titleAccent}
            intro={copy.intro}
            ghost={copy.ghost}
          />

          <div className="relative z-10 mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <div className="rounded-[2rem] border border-line-dark bg-navy-900 p-3 sm:p-5">
                <svg
                  viewBox="0 0 1000 580"
                  role="img"
                  aria-labelledby="route-map-title route-map-desc"
                  className="h-auto w-full"
                >
                  <title id="route-map-title">Peta ilustrasi wilayah operasi PT Bunga Teratai</title>
                  <desc id="route-map-desc">
                    Garis rute ilustrasi dari Samarinda ke Bontang, Muara Berau, Senipah, Banjarmasin, Majene,
                    Parepare, Kendari, dan Semarang.
                  </desc>

                  <path
                    d="M 90 130 C 160 60, 380 50, 470 120 C 512 160, 498 300, 456 420 C 416 500, 260 520, 170 440 C 100 360, 60 220, 90 130 Z"
                    fill="var(--color-navy-800)"
                    stroke="var(--color-line-dark)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 700 130 C 760 118, 824 150, 842 200 C 860 250, 830 280, 802 292 C 822 342, 842 402, 802 452 C 760 472, 720 442, 700 402 C 680 362, 720 332, 700 302 C 660 272, 640 220, 660 170 Z"
                    fill="var(--color-navy-800)"
                    stroke="var(--color-line-dark)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 180 522 C 262 506, 420 506, 520 522 L 520 580 L 180 580 Z"
                    fill="var(--color-navy-800)"
                    stroke="var(--color-line-dark)"
                    strokeWidth="1.5"
                  />

                  {ports.map((port) => {
                    const midX = (hub.x + port.x) / 2
                    const midY = (hub.y + port.y) / 2 - 28
                    return (
                      <path
                        key={`route-${port.name}`}
                        d={`M ${hub.x} ${hub.y} Q ${midX} ${midY} ${port.x} ${port.y}`}
                        fill="none"
                        stroke="var(--color-brand)"
                        strokeWidth="1.6"
                        strokeDasharray="5 6"
                        opacity="0.85"
                      />
                    )
                  })}

                  {ports.map((port) => (
                    <g key={port.name}>
                      <circle
                        cx={port.x}
                        cy={port.y}
                        r="4.5"
                        fill="var(--color-paper)"
                        stroke="var(--color-navy-950)"
                        strokeWidth="1.5"
                      />
                      <text
                        x={port.labelX ?? port.x}
                        y={port.labelY ?? port.y - 12}
                        textAnchor={port.anchor ?? 'middle'}
                        fill="var(--color-steel-300)"
                        fontSize="12"
                        fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                      >
                        {port.name}
                      </text>
                    </g>
                  ))}

                  <circle cx={hub.x} cy={hub.y} r="8" fill="var(--color-brand)" />
                  <circle cx={hub.x} cy={hub.y} r="14" fill="none" stroke="var(--color-brand)" strokeWidth="1.2" opacity="0.5" />
                  <text
                    x={hub.x}
                    y={hub.y - 24}
                    textAnchor="middle"
                    fill="var(--color-paper)"
                    fontSize="15"
                    fontWeight="700"
                    fontFamily="'Plus Jakarta Sans Variable', ui-sans-serif, sans-serif"
                  >
                    Samarinda
                  </text>
                </svg>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-steel-300">{copy.note}</p>
            </div>

            <div>
              <p className="label-mono text-red-on-dark">{copy.regionsLabel}</p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {regionNames.map((name, index) => (
                  <li
                    key={name}
                    className="flex min-h-11 items-center gap-3 rounded-full border border-line-dark bg-navy-900/70 px-4 py-2 text-[15px] text-paper"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-strong text-[10px] font-semibold text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
