import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { filterFleet, fleet, getFleetStats, type FleetCategory } from '../data/fleet'
import { content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { FleetFilter } from '../components/FleetFilter'
import { FleetMarquee } from './FleetMarquee'
import { Reveal } from '../components/Reveal'

const stats = getFleetStats(fleet)

const counts: Record<FleetCategory, number> = {
  all: stats.total,
  tugboat: stats.tugboats,
  barge: stats.barges,
  passenger: stats.passenger,
  spob: stats.spob,
}

export function Fleet() {
  const [category, setCategory] = useState<FleetCategory>('all')
  const visible = filterFleet(fleet, category)
  const typeLabels = content.fleet.typeLabels
  const fields = content.fleet.fields
  const emptyLabel = (vessel: (typeof fleet)[number]) =>
    vessel.type === 'barge' ? content.fleet.noEngine : content.fleet.emptyEngine

  return (
    <section id="armada" className="py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          kicker={content.fleet.kicker}
          title={content.fleet.title}
          intro={content.fleet.intro}
        />

        <div className="mt-10">
          <FleetMarquee />
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FleetFilter
            value={category}
            onChange={setCategory}
            counts={counts}
            label={content.fleet.filterLabel}
          />
          <p className="label-mono text-steel-600" aria-live="polite" data-fleet-count>
            {visible.length} {content.fleet.shownSuffix}
          </p>
        </div>

        <Reveal>
          <ul className="mt-8 border-t border-line">
            {visible.map((vessel) => (
              <li key={vessel.name}>
                <details className="fleet-row group border-b border-line" data-vessel={vessel.name} data-type={vessel.type}>
                  <summary className="grid min-h-16 grid-cols-[minmax(0,1fr)_24px] items-center gap-x-4 px-1 py-4 transition-colors hover:bg-paper-raised md:grid-cols-[minmax(0,1.4fr)_140px_90px_70px_170px_24px] md:px-3">
                    <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-navy-900">
                      {vessel.name.toUpperCase()}
                    </span>
                    <span className="label-mono hidden text-steel-600 md:block">{typeLabels[vessel.type]}</span>
                    <span className="label-mono hidden text-steel-600 md:block">
                      {vessel.gt.toLocaleString('id-ID')} GT
                    </span>
                    <span className="label-mono hidden text-steel-600 md:block">{vessel.year}</span>
                    <span className="label-mono hidden truncate text-steel-600 md:block">
                      {vessel.power ?? emptyLabel(vessel)}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      size={18}
                      className="text-steel-600 transition-transform group-open:rotate-180"
                    />
                  </summary>

                  <dl className="grid gap-4 border-t border-line bg-paper-raised px-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <dt className="label-mono text-steel-600">{fields.type}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-navy-900">{typeLabels[vessel.type]}</dd>
                    </div>
                    <div>
                      <dt className="label-mono text-steel-600">{fields.builtIn}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-navy-900">
                        {vessel.builtIn}, {vessel.year}
                      </dd>
                    </div>
                    <div>
                      <dt className="label-mono text-steel-600">{fields.engine}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-navy-900">
                        {vessel.engine ?? emptyLabel(vessel)}
                      </dd>
                    </div>
                    <div>
                      <dt className="label-mono text-steel-600">{fields.power}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-navy-900">
                        {vessel.power ?? emptyLabel(vessel)}
                      </dd>
                    </div>
                  </dl>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mt-6 text-sm text-steel-600">{content.fleet.note}</p>
      </div>
    </section>
  )
}
