import { content, fleetGroups } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Fleet() {
  const fleet = content.fleet

  return (
    <section id="armada" className="bg-paper py-20 md:py-28">
      <div className="shell">
        <SectionHeading title={fleet.title} titleAccent={fleet.titleAccent} intro={fleet.intro} />

        <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {fleetGroups.map((group) => (
            <article key={group.key} data-fleet-group={group.key} className="bg-white p-7 sm:p-8">
              <p className="flex items-baseline gap-2 text-[clamp(2.8rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em] text-navy-900 tabular-nums">
                {group.count}
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-steel-600 uppercase">
                  {fleet.unitLabel}
                </span>
              </p>
              <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-navy-900">{group.label}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-steel-600">{group.body}</p>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-[82ch] text-sm leading-relaxed text-steel-600">{fleet.closing}</p>
      </div>
    </section>
  )
}
