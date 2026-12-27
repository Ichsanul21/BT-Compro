type Variant = 'ribbons' | 'sweep' | 'dip' | 'scallop'

type TransitionProps = {
  variant: Variant
  layers: readonly string[]
  flip?: boolean
  className?: string
}

const PATHS: Record<Variant, readonly string[]> = {
  ribbons: [
    'M0,30 C220,54 380,14 600,34 C820,54 1000,62 1180,40 C1300,26 1380,28 1440,38 L1440,160 L0,160 Z',
    'M0,50 C240,72 420,36 660,56 C880,72 1040,80 1220,62 C1320,50 1390,54 1440,62 L1440,160 L0,160 Z',
    'M0,72 C260,90 460,58 700,76 C920,92 1080,98 1260,84 C1350,76 1400,80 1440,86 L1440,160 L0,160 Z',
    'M0,94 C280,108 500,82 740,98 C960,112 1120,116 1300,106 C1370,102 1410,104 1440,110 L1440,160 L0,160 Z',
  ],
  sweep: [
    'M0,40 C260,14 520,72 840,50 C1100,32 1300,10 1440,28 L1440,160 L0,160 Z',
    'M0,76 C320,56 600,102 920,82 C1160,64 1330,54 1440,64 L1440,160 L0,160 Z',
  ],
  dip: [
    'M0,36 C340,90 620,94 920,60 C1140,30 1310,32 1440,48 L1440,160 L0,160 Z',
    'M0,70 C360,108 660,108 980,80 C1190,60 1340,66 1440,80 L1440,160 L0,160 Z',
  ],
  scallop: [
    'M0,40 Q90,18 180,40 T360,40 T540,40 T720,40 T900,40 T1080,40 T1260,40 T1440,40 L1440,160 L0,160 Z',
    'M0,62 Q110,42 220,62 T440,62 T660,62 T880,62 T1100,62 T1320,62 T1540,62 L1540,160 L0,160 Z',
    'M0,84 Q130,66 260,84 T520,84 T780,84 T1040,84 T1300,84 T1560,84 L1560,160 L0,160 Z',
  ],
}

export function Transition({ variant, layers, flip = false, className = '' }: TransitionProps) {
  const paths = PATHS[variant]
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -bottom-2 z-0 h-[96px] overflow-hidden sm:h-[140px] ${className}`}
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
