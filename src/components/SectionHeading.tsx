import { Reveal } from './Reveal'

type SectionHeadingProps = {
  title: string
  titleAccent?: string
  intro?: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({ title, titleAccent, intro, tone = 'light' }: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <Reveal>
      <div className="max-w-4xl">
        <h2
          className={`font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.95] font-bold tracking-[0.005em] text-balance uppercase ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
          {titleAccent ? (
            <>
              {' '}
              <span className="text-brand">{titleAccent}</span>
            </>
          ) : null}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-[60ch] text-[17px] leading-[1.7] ${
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
