import { Reveal } from './Reveal'

type SectionHeadingProps = {
  title: string
  titleAccent?: string
  intro?: string
  tone?: 'light' | 'onRed'
}

export function SectionHeading({ title, titleAccent, intro, tone = 'light' }: SectionHeadingProps) {
  const onRed = tone === 'onRed'
  return (
    <Reveal>
      <div className="max-w-4xl">
        <h2
          className={`text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance ${
            onRed ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
          {titleAccent ? (
            <>
              {' '}
              <span className={onRed ? 'text-brand-soft' : 'text-brand'}>{titleAccent}</span>
            </>
          ) : null}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-[60ch] text-[17px] leading-[1.7] ${
              onRed ? 'text-on-red-soft' : 'text-ink-soft'
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
