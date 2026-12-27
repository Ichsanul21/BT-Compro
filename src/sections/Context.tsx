import { content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Context() {
  const copy = content.context

  return (
    <section id="lapangan" className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <p className="text-[clamp(4rem,10vw,7.5rem)] leading-none font-extrabold tracking-[-0.05em] text-brand">
            {copy.statValue}
          </p>
          <p className="mt-3 max-w-[24ch] text-lg leading-snug font-semibold text-navy-900">
            {copy.statLabel}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-steel-600">{copy.statSource}</p>
          <span aria-hidden="true" className="mt-7 block h-1 w-16 rounded-full bg-brand" />
        </div>

        <div>
          <SectionHeading title={copy.title} titleAccent={copy.titleAccent} />
          <div className="mt-6 space-y-5 text-[17px] leading-[1.7] text-steel-600">
            <p>{copy.body1}</p>
            <p>{copy.body2}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
