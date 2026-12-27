import { Reveal } from './Reveal'

type SectionHeadingProps = {
  title: string
  titleAccent?: string
  intro?: string
  tone?: 'light' | 'dark' | 'red'
  align?: 'left' | 'center'
}

const toneClass = {
  light: { title: 'text-navy-900', accent: 'text-brand', intro: 'text-steel-600' },
  dark: { title: 'text-white', accent: 'text-brand', intro: 'text-steel-300' },
  red: { title: 'text-white', accent: 'text-navy-950', intro: 'text-white' },
}

export function SectionHeading({ title, titleAccent, intro, tone = 'light', align = 'left' }: SectionHeadingProps) {
  const colors = toneClass[tone]

  return (
    <Reveal>
      <div className={align === 'center' ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl'}>
        <h2
          className={`text-[clamp(2rem,4.6vw,3.9rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance uppercase ${colors.title}`}
        >
          {title}
          {titleAccent ? (
            <>
              {' '}
              <span className={colors.accent}>{titleAccent}</span>
            </>
          ) : null}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-[60ch] text-[17px] leading-[1.65] ${colors.intro} ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
