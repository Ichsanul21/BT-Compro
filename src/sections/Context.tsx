import { chapters, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'

export function Context() {
  const copy = content.context

  return (
    <section id="lapangan" className="on-dark relative overflow-hidden bg-abyss py-20 text-white md:py-28">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-64 w-64 border-t border-r border-line-dark"
      />

      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.context.number} label={chapters.context.label} tone="dark" />
          </div>
        </div>

        <div>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading tone="dark" title={copy.title} titleAccent={copy.titleAccent} />
              <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-steel-300">
                <p>{copy.body1}</p>
                <p>{copy.body2}</p>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-line-dark pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="text-[clamp(4rem,8vw,6.5rem)] leading-none font-light tracking-[-0.05em] text-brand">
                {copy.statValue}
              </p>
              <p className="mt-4 max-w-[22ch] text-lg leading-snug font-normal text-white">
                {copy.statLabel}
              </p>
              <p className="mt-3 font-mono text-[10px] tracking-[0.08em] text-steel-300 uppercase">
                {copy.statSource}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
