type WaveProps = {
  fill?: string
  flip?: boolean
  className?: string
}

export function Wave({ fill = 'text-white', flip = false, className = '' }: WaveProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-0 h-[56px] w-full sm:h-[96px] ${
        flip ? 'bottom-0 rotate-180' : 'top-0'
      } ${fill} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0,0 H1440 V58 C1360,42 1270,46 1140,72 C920,118 800,72 560,44 C330,18 180,120 0,70 Z"
      />
    </svg>
  )
}
