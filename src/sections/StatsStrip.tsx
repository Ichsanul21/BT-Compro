import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'
import { Reveal } from '../components/Reveal'

const stats = getFleetStats(fleet)

const items = [
  { key: 'total', value: stats.total, label: content.stats.labels.total, accent: true },
  { key: 'tugboats', value: stats.tugboats, label: content.stats.labels.tugboats, accent: false },
  { key: 'barges', value: stats.barges, label: content.stats.labels.barges, accent: false },
  { key: 'passenger', value: stats.passenger, label: content.stats.labels.passenger, accent: false },
  { key: 'spob', value: stats.spob, label: content.stats.labels.spob, accent: false },
  { key: 'since', value: company.foundedYear, label: content.stats.labels.since, accent: false },
]

export function StatsStrip() {
  return (
    <section aria-label="Ringkasan armada" className="on-dark border-y border-line-dark bg-navy-950 text-paper">
      <div className="shell py-12 md:py-16">
        <Reveal>
          <p className="label-mono text-red-on-dark">{content.stats.kicker}</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {items.map((item) => (
              <div key={item.key} className="flex flex-col-reverse">
                <dt className="label-mono mt-3 text-steel-300">{item.label}</dt>
                <dd
                  data-stat={item.key}
                  className={`text-[clamp(2.4rem,5vw,4rem)] leading-none font-bold tracking-[-0.04em] ${
                    item.accent ? 'text-brand' : 'text-paper'
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
