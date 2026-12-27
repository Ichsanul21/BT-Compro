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
          className={`text-[clamp(2rem,4.4vw,3.7rem)] leading-[1.06] font-light tracking-[-0.035em] text-balance ${
            dark ? 'text-white' : 'text-navy-950'
          }`}
        >
          {title}
          {titleAccent ? (
            <>
              {' '}
              <span className="font-normal text-brand">{titleAccent}</span>
            </>
          ) : null}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-[58ch] text-[17px] leading-[1.7] ${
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
