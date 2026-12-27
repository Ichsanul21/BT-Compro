import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'

const stats = getFleetStats(fleet)

const items = [
  { key: 'total', value: stats.total, label: content.stats.labels.total },
  { key: 'tugboats', value: stats.tugboats, label: content.stats.labels.tugboats },
  { key: 'barges', value: stats.barges, label: content.stats.labels.barges },
  { key: 'passenger', value: stats.passenger, label: content.stats.labels.passenger },
  { key: 'spob', value: stats.spob, label: content.stats.labels.spob },
  { key: 'since', value: company.foundedYear, label: content.stats.labels.since },
]

export function StatsStrip() {
  return (
    <section aria-label="Ringkasan armada" className="relative overflow-hidden bg-navy-950 text-white">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 h-72 w-72 rounded-full bg-brand/15"
      />

      <div className="shell relative z-10 py-12 md:py-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col-reverse ${
                index > 0 ? 'lg:border-line-dark lg:border-l lg:pl-6' : ''
              }`}
            >
              <dt className="label-mono mt-2.5 text-[11px] tracking-[0.08em] text-steel-300 uppercase">
                {item.label}
              </dt>
              <dd
                data-stat={item.key}
                className={`text-[clamp(2.4rem,4.6vw,3.8rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums ${
                  item.key === 'total' ? 'text-brand' : 'text-white'
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
