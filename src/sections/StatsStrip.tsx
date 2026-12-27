import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'
import { Wave } from '../components/Wave'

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
    <section aria-label="Ringkasan armada" className="relative overflow-hidden bg-white pb-14 text-navy md:pb-16">
      <Wave fill="text-navy-deep" />

      <div className="shell relative z-10 pt-24 sm:pt-28">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col-reverse ${
                index > 0 ? 'lg:border-line lg:border-l lg:pl-6' : ''
              }`}
            >
              <dt className="label-mono mt-3 tracking-[0.14em] text-steel-600 uppercase">{item.label}</dt>
              <dd
                data-stat={item.key}
                className={`font-display text-[clamp(3rem,5.6vw,4.8rem)] leading-[0.85] font-bold tracking-[0.01em] tabular-nums ${
                  item.key === 'total' ? 'text-brand' : 'text-navy'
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
