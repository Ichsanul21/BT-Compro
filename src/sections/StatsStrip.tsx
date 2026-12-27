import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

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
    <section aria-label="Ringkasan armada" className="relative py-5 md:py-6">
      <div className="shell">
        <div
          className="relative overflow-hidden rounded-[2.5rem] bg-white px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <SectionHeading
            align="center"
            kicker={content.stats.kicker}
            title={content.stats.title}
            titleAccent={content.stats.titleAccent}
            ghost={content.stats.ghost}
          />

          <dl className="relative z-10 mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {items.map((item, index) => (
              <div key={item.key} className="flex flex-col-reverse items-center text-center">
                <dt className="label-mono mt-4 text-steel-600">{item.label}</dt>
                <dd
                  data-stat={item.key}
                  className={`flex aspect-square w-full max-w-[176px] items-center justify-center rounded-full text-[clamp(2rem,4vw,3.2rem)] leading-none font-extrabold tracking-[-0.04em] ${
                    index % 2 === 0 ? 'bg-navy-950 text-paper' : 'bg-brand-strong text-white'
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
