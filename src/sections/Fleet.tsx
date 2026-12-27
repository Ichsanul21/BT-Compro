import { content, fleetGroups } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Transition } from '../components/Transition'

export function Fleet() {
  const fleet = content.fleet

  return (
    <section id="armada" className="on-red relative overflow-hidden bg-brand-strong text-white">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 h-[420px] w-[420px] rounded-full border-2 border-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-brand-soft"
      />

      <div className="shell relative z-10 pt-20 pb-40 md:pt-24 md:pb-48">
        <SectionHeading
          tone="onRed"
          title={fleet.title}
          titleAccent={fleet.titleAccent}
          intro={fleet.intro}
        />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {fleetGroups.map((group, index) => (
            <article
              key={group.key}
              data-fleet-group={group.key}
              className={`relative ${index % 2 === 1 ? 'lg:translate-y-10' : ''}`}
            >
              <div className="flex items-end gap-3">
                <p className="text-[clamp(4rem,7.4vw,6.4rem)] leading-[0.82] font-semibold tracking-[-0.05em] text-white">
                  {group.count}
                </p>
                <span className="mb-1.5 flex flex-col gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-soft" />
                  <span className="font-mono text-[10px] tracking-[0.12em] text-on-red-soft uppercase">
                    {fleet.unitLabel}
                  </span>
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-white">{group.label}</h3>
              <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-on-red-soft">{group.body}</p>
            </article>
          ))}
        </div>

        <p className="mt-20 max-w-[76ch] text-sm leading-relaxed text-on-red-soft lg:mt-28">{fleet.closing}</p>
      </div>

      <Transition variant="scallop" layers={['text-brand', 'text-brand-strong', 'text-white']} />
    </section>
  )
}
