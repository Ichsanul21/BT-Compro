import { Reveal } from './Reveal'

type SectionHeadingProps = {
  kicker?: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({ kicker, title, intro, tone = 'light' }: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <Reveal>
      <div className="max-w-4xl">
        {kicker ? (
          <p className={`label-mono ${dark ? 'text-red-on-dark' : 'text-brand-strong'}`}>{kicker}</p>
        ) : null}
        <h2
          className={`mt-3 text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] ${
            dark ? 'text-paper' : 'text-navy-900'
          }`}
        >
          {title}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-[62ch] text-[17px] leading-[1.65] ${
              dark ? 'text-steel-300' : 'text-steel-600'
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
