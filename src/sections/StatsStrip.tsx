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
    <section aria-label="Ringkasan armada" className="border-b border-line bg-sand text-navy-950">
      <div className="shell pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line pb-4">
          <p className="chapter-label text-steel-600">{content.stats.eyebrowLeft}</p>
          <p className="chapter-label text-steel-600">{content.stats.eyebrowRight}</p>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col-reverse py-8 pr-4 ${
                index > 0 ? 'lg:border-line lg:border-l lg:pl-6' : ''
              }`}
            >
              <dt className="label-mono mt-3 tracking-[0.14em] text-steel-600 uppercase">{item.label}</dt>
              <dd
                data-stat={item.key}
                className={`text-[clamp(2.5rem,4.8vw,3.9rem)] leading-none font-light tracking-[-0.04em] tabular-nums ${
                  item.key === 'total' ? 'text-brand' : 'text-navy-950'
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
