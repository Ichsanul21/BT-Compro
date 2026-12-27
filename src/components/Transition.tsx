type Variant = 'ribbons' | 'sweep' | 'dip' | 'scallop'

type TransitionProps = {
  variant: Variant
  layers: readonly string[]
  flip?: boolean
  className?: string
}

const PATHS: Record<Variant, readonly string[]> = {
  ribbons: [
    'M0,34 C220,58 380,18 600,38 C820,58 1000,66 1180,44 C1300,30 1380,32 1440,42 L1440,160 L0,160 Z',
    'M0,48 C240,68 420,34 660,52 C880,68 1040,74 1220,58 C1320,48 1390,50 1440,58 L1440,160 L0,160 Z',
    'M0,62 C260,78 460,50 700,66 C920,80 1080,84 1260,72 C1350,66 1400,68 1440,74 L1440,160 L0,160 Z',
    'M0,78 C280,90 500,68 740,82 C960,94 1120,96 1300,88 C1370,84 1410,86 1440,92 L1440,160 L0,160 Z',
  ],
  sweep: [
    'M0,44 C260,20 520,74 840,54 C1100,38 1300,18 1440,34 L1440,160 L0,160 Z',
    'M0,72 C320,54 600,96 920,78 C1160,62 1330,52 1440,62 L1440,160 L0,160 Z',
  ],
  dip: [
    'M0,40 C340,88 620,90 920,58 C1140,32 1310,34 1440,48 L1440,160 L0,160 Z',
    'M0,66 C360,102 660,100 980,74 C1190,56 1340,60 1440,72 L1440,160 L0,160 Z',
  ],
  scallop: [
    'M0,44 Q90,24 180,44 T360,44 T540,44 T720,44 T900,44 T1080,44 T1260,44 T1440,44 L1440,160 L0,160 Z',
    'M0,60 Q110,42 220,60 T440,60 T660,60 T880,60 T1100,60 T1320,60 T1540,60 L1540,160 L0,160 Z',
    'M0,76 Q130,60 260,76 T520,76 T780,76 T1040,76 T1300,76 T1560,76 L1560,160 L0,160 Z',
  ],
}

export function Transition({ variant, layers, flip = false, className = '' }: TransitionProps) {
  const paths = PATHS[variant]
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -bottom-1.5 z-0 h-[84px] overflow-hidden sm:h-[120px] ${className}`}
    >
      <div className={`relative h-full w-full ${flip ? '-scale-x-100' : ''}`}>
        {paths.map((d, index) => (
          <svg
            key={index}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className={`wave-layer wave-${index} ${layers[index] ?? layers[layers.length - 1]}`}
            style={{ zIndex: index }}
          >
            <path d={d} fill="currentColor" />
          </svg>
        ))}
      </div>
    </div>
  )
}
