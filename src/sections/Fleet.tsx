import { chapters, content, fleetGroups } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'

export function Fleet() {
  const fleet = content.fleet

  return (
    <section id="armada" className="on-dark relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[calc(50%-2px)] hidden h-full w-px bg-line-dark lg:block"
      />

      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.fleet.number} label={chapters.fleet.label} tone="dark" />
          </div>
        </div>

        <div>
          <SectionHeading tone="dark" title={fleet.title} titleAccent={fleet.titleAccent} intro={fleet.intro} />

          <div className="mt-11 border-t border-line-dark">
            {fleetGroups.map((group, index) => (
              <article
                key={group.key}
                data-fleet-group={group.key}
                className="grid gap-3 border-b border-line-dark py-8 sm:grid-cols-[44px_200px_1fr] sm:items-baseline sm:gap-x-6 lg:grid-cols-[56px_250px_1fr]"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] text-red-on-dark">
                  0{index + 1}
                </span>
                <p className="text-[clamp(2.75rem,5vw,4.25rem)] leading-none font-light tracking-[-0.04em] text-white tabular-nums">
                  {group.count}
                  <span className="ml-2.5 font-mono text-[11px] tracking-[0.12em] text-steel-300 uppercase">
                    {fleet.unitLabel}
                  </span>
                </p>
                <div>
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-white">{group.label}</h3>
                  <p className="mt-1.5 max-w-[56ch] text-[15px] leading-[1.7] text-steel-300">{group.body}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-7 max-w-[78ch] text-sm leading-relaxed text-steel-300">{fleet.closing}</p>
        </div>
      </div>
    </section>
  )
}
