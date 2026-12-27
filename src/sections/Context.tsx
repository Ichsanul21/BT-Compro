import { content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Transition } from '../components/Transition'

export function Context() {
  const copy = content.context

  return (
    <section id="lapangan" className="relative overflow-x-clip bg-cream text-cherry">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-lemonade"
      />

      <div className="shell relative z-10 grid gap-12 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading title={copy.title} titleAccent={copy.titleAccent} />
          <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-cherry/75">
            <p>{copy.body1}</p>
            <p>{copy.body2}</p>
          </div>
        </div>

        <div className="relative flex flex-col items-start lg:items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-0 h-44 w-44 rounded-full border-2 border-punchy/35 sm:h-56 sm:w-56"
          />
          <p className="relative text-[clamp(4.6rem,10vw,8.4rem)] leading-[0.82] font-semibold tracking-[-0.05em] text-cherry">
            {copy.statValue}
          </p>
          <p className="relative mt-5 max-w-[24ch] text-lg leading-snug font-medium text-cherry">
            {copy.statLabel}
          </p>
          <p className="relative mt-3 font-mono text-[10px] tracking-[0.06em] text-cherry/80 uppercase">
            {copy.statSource}
          </p>
        </div>
      </div>

      <Transition variant="dip" flip layers={['text-punchy', 'text-cream']} />
    </section>
  )
}
