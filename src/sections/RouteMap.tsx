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
    <section id="rute" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading title={copy.title} titleAccent={copy.titleAccent} intro={copy.intro} />

          <div className="mt-8">
            <p className="label-mono text-brand-strong">{copy.regionsLabel}</p>
            <ul className="mt-4 grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-6">
              {regionNames.map((name) => (
                <li
                  key={name}
                  className="flex min-h-11 items-center gap-3 border-b border-line py-2.5 text-sm font-medium text-navy-900"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-steel-600">{copy.note}</p>
          </div>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 rounded-full bg-brand-soft sm:h-36 sm:w-36"
          />
          <div
            className="relative overflow-hidden rounded-[2rem] border border-line bg-navy-950 p-3 sm:p-5"
            style={{ boxShadow: 'var(--shadow-panel)' }}
          >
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
        </div>
      </div>
    </section>
  )
}
