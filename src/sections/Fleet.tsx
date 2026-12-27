import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { filterFleet, fleet, getFleetStats, type FleetCategory } from '../data/fleet'
import { content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { FleetFilter } from '../components/FleetFilter'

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
  const scrollRef = useRef<HTMLDivElement>(null)
  const visible = filterFleet(fleet, category)
  const typeLabels = content.fleet.typeLabels
  const fields = content.fleet.fields
  const emptyLabel = (vessel: (typeof fleet)[number]) =>
    vessel.type === 'barge' ? content.fleet.noEngine : content.fleet.emptyEngine

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [category])

  return (
    <section id="armada" className="bg-paper py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          title={content.fleet.title}
          titleAccent={content.fleet.titleAccent}
          intro={content.fleet.intro}
        />

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FleetFilter value={category} onChange={setCategory} counts={counts} label={content.fleet.filterLabel} />
          <p className="label-mono text-steel-600" aria-live="polite" data-fleet-count>
            {visible.length} {content.fleet.shownSuffix}
          </p>
        </div>

        <div
          className="mt-5 overflow-hidden rounded-[1.5rem] border border-line bg-white"
          style={{ boxShadow: 'var(--shadow-panel)' }}
        >
          <div
            aria-hidden="true"
            className="label-mono hidden h-11 grid-cols-[minmax(0,1fr)_140px_90px_70px_150px_20px] items-center gap-4 border-b border-line bg-paper-raised pr-[calc(1.25rem+10px)] pl-5 text-steel-600 md:grid"
          >
            <span>Kapal</span>
            <span>Jenis</span>
            <span>GT</span>
            <span>Tahun</span>
            <span>Daya</span>
            <span />
          </div>

          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-label="Daftar armada. Gulir di dalam daftar untuk melihat semua kapal."
            className="fleet-scroll focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-strong"
          >
            <ul>
              {visible.map((vessel) => (
                <li key={vessel.name}>
                  <details
                    className="fleet-row group border-b border-line transition-colors last:border-b-0 open:bg-paper-raised"
                    data-vessel={vessel.name}
                    data-type={vessel.type}
                  >
                    <summary className="grid h-[72px] grid-cols-[minmax(0,1fr)_20px] items-center gap-4 px-5 transition-colors hover:bg-paper-raised md:grid-cols-[minmax(0,1fr)_140px_90px_70px_150px_20px]">
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-bold tracking-[-0.01em] text-navy-900">
                          {vessel.name.toUpperCase()}
                        </span>
                        <span className="label-mono mt-1 block truncate text-[11px] text-steel-600 md:hidden">
                          {typeLabels[vessel.type]} · {vessel.gt.toLocaleString('id-ID')} GT · {vessel.year}
                        </span>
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

                    <dl className="grid gap-4 border-t border-line bg-paper-raised px-5 py-5 sm:grid-cols-2 lg:grid-cols-4">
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
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-xs leading-relaxed text-steel-600">
            Lima kapal ditampilkan sekaligus. Gulir di dalam panel untuk melihat seluruh {stats.total} kapal.
          </p>
          <p className="text-xs leading-relaxed text-steel-600">{content.fleet.note}</p>
        </div>
      </div>
    </section>
  )
}
