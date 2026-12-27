import { content, fleetGroups } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Wave } from '../components/Wave'

export function Fleet() {
  const fleet = content.fleet

  return (
    <section id="armada" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <Wave fill="text-ice" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 h-[420px] w-[420px] rounded-full border-2 border-brand/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-brand/10"
      />

      <div className="shell relative z-10 pt-4">
        <SectionHeading tone="dark" title={fleet.title} titleAccent={fleet.titleAccent} intro={fleet.intro} />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {fleetGroups.map((group, index) => (
            <article
              key={group.key}
              data-fleet-group={group.key}
              className={`relative ${index % 2 === 1 ? 'lg:translate-y-10' : ''}`}
            >
              <div className="flex items-end gap-3">
                <p className="font-display text-[clamp(4.8rem,8.8vw,7.4rem)] leading-[0.76] font-bold tracking-[0.01em] text-white">
                  {group.count}
                </p>
                <span className="mb-2 flex flex-col gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="font-mono text-[10px] tracking-[0.14em] text-steel-300 uppercase">
                    {fleet.unitLabel}
                  </span>
                </span>
              </div>
              <h3 className="mt-4 font-display text-[26px] leading-none font-semibold tracking-[0.03em] text-white uppercase">
                {group.label}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.7] text-steel-300">{group.body}</p>
            </article>
          ))}
        </div>

        <p className="mt-20 max-w-[76ch] text-sm leading-relaxed text-steel-300 lg:mt-28">{fleet.closing}</p>
      </div>
    </section>
  )
}
