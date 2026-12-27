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
        d="M0,70 C180,120 330,18 560,44 C800,72 920,118 1140,72 C1270,46 1360,42 1440,58 L1440,120 L0,120 Z"
      />
    </svg>
  )
}
