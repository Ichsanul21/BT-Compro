type Variant = 'ribbons' | 'sweep' | 'dip' | 'scallop'

type TransitionProps = {
  variant: Variant
  layers: readonly string[]
  flip?: boolean
  className?: string
}

const PATHS: Record<Variant, readonly string[]> = {
  ribbons: [
    'M0,48 C200,112 360,22 580,56 C800,90 940,128 1140,78 C1270,44 1370,44 1440,62 L1440,160 L0,160 Z',
    'M0,76 C220,124 400,50 640,78 C860,104 1000,134 1190,96 C1310,70 1390,78 1440,92 L1440,160 L0,160 Z',
    'M0,104 C240,138 440,84 680,102 C900,119 1060,142 1240,116 C1340,100 1400,106 1440,112 L1440,160 L0,160 Z',
    'M0,130 C260,150 480,116 720,126 C960,136 1120,150 1280,136 C1370,128 1410,132 1440,136 L1440,160 L0,160 Z',
  ],
  sweep: [
    'M0,58 C260,24 520,122 840,86 C1100,56 1300,22 1440,46 L1440,160 L0,160 Z',
    'M0,106 C320,80 600,146 920,112 C1160,86 1330,70 1440,86 L1440,160 L0,160 Z',
  ],
  dip: [
    'M0,52 C340,152 620,150 920,88 C1140,42 1310,44 1440,66 L1440,160 L0,160 Z',
    'M0,100 C360,160 660,148 980,104 C1190,76 1340,82 1440,102 L1440,160 L0,160 Z',
  ],
  scallop: [
    'M0,64 Q90,26 180,64 T360,64 T540,64 T720,64 T900,64 T1080,64 T1260,64 T1440,64 L1440,160 L0,160 Z',
    'M0,88 Q110,54 220,88 T440,88 T660,88 T880,88 T1100,88 T1320,88 T1540,88 L1540,160 L0,160 Z',
    'M0,112 Q130,84 260,112 T520,112 T780,112 T1040,112 T1300,112 T1560,112 L1560,160 L0,160 Z',
  ],
}

export function Transition({ variant, layers, flip = false, className = '' }: TransitionProps) {
  const paths = PATHS[variant]
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -bottom-1.5 z-0 h-[98px] overflow-hidden sm:h-[142px] ${className}`}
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
