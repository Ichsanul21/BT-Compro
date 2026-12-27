import { content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Wave } from '../components/Wave'

export function Context() {
  const copy = content.context

  return (
    <section id="lapangan" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <Wave fill="text-ice" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-brand/10"
      />

      <div className="shell relative z-10 grid gap-12 pt-4 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading tone="dark" title={copy.title} titleAccent={copy.titleAccent} />
          <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-steel-300">
            <p>{copy.body1}</p>
            <p>{copy.body2}</p>
          </div>
        </div>

        <div className="relative flex flex-col items-start lg:items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-0 h-44 w-44 rounded-full border-2 border-brand/40 sm:h-56 sm:w-56"
          />
          <p className="relative font-display text-[clamp(5.4rem,11vw,9rem)] leading-[0.78] font-bold tracking-[0.01em] text-brand">
            {copy.statValue}
          </p>
          <p className="relative mt-5 max-w-[24ch] text-lg leading-snug font-medium text-white">
            {copy.statLabel}
          </p>
          <p className="relative mt-3 font-mono text-[10px] tracking-[0.08em] text-steel-300 uppercase">
            {copy.statSource}
          </p>
        </div>
      </div>
    </section>
  )
}
