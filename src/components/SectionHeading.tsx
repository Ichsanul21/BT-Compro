import { Reveal } from './Reveal'

type SectionHeadingProps = {
  kicker?: string
  title: string
  titleAccent?: string
  intro?: string
  ghost?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
}

export function SectionHeading({
  kicker,
  title,
  titleAccent,
  intro,
  ghost,
  tone = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  const center = align === 'center'

  return (
    <Reveal>
      <div className={`relative ${center ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl'}`}>
        {ghost ? (
          <span
            aria-hidden="true"
            className={`ghost-word -top-10 ${center ? 'left-1/2 -translate-x-1/2' : '-left-2'} ${
              dark ? 'text-paper/5' : 'text-navy-900/5'
            }`}
          >
            {ghost}
          </span>
        ) : null}
        <div className="relative z-10">
          {kicker ? (
            <p
              className={`label-mono inline-flex items-center gap-2 ${
                dark ? 'text-red-on-dark' : 'text-brand-strong'
              } ${center ? 'justify-center' : ''}`}
            >
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
              {kicker}
            </p>
          ) : null}
          <h2
            className={`mt-3 text-[clamp(2rem,4.8vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.035em] uppercase ${
              dark ? 'text-paper' : 'text-navy-900'
            }`}
          >
            {title}
            {titleAccent ? <span className="block text-brand">{titleAccent}</span> : null}
          </h2>
          {intro ? (
            <p
              className={`mt-5 max-w-[62ch] text-[17px] leading-[1.65] ${
                dark ? 'text-steel-300' : 'text-steel-600'
              } ${center ? 'mx-auto' : ''}`}
            >
              {intro}
            </p>
          ) : null}
        </div>
      </div>
    </Reveal>
  )
}
