import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'
import { Transition } from '../components/Transition'

const stats = getFleetStats(fleet)

const items = [
  { key: 'total', value: stats.total, label: content.stats.labels.total },
  { key: 'tugboats', value: stats.tugboats, label: content.stats.labels.tugboats },
  { key: 'barges', value: stats.barges, label: content.stats.labels.barges },
  { key: 'passenger', value: stats.passenger, label: content.stats.labels.passenger },
  { key: 'cargo', value: stats.cargo, label: content.stats.labels.cargo },
  { key: 'tanker', value: stats.tanker, label: content.stats.labels.tanker },
  { key: 'since', value: company.foundedYear, label: content.stats.labels.since },
]

export function StatsStrip() {
  return (
    <section aria-label="Ringkasan armada" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 flex min-h-[260px] items-center pt-8 pb-32 sm:min-h-[300px] sm:pt-10 sm:pb-40">
        <dl className="grid w-full grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
          {items.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col-reverse ${
                index > 0 ? 'lg:border-line lg:border-l lg:pl-4' : ''
              }`}
            >
              <dt className="label-mono mt-2.5 tracking-[0.1em] text-ink-soft uppercase">{item.label}</dt>
              <dd
                data-stat={item.key}
                className={`text-[clamp(2.3rem,4.4vw,3.6rem)] leading-[0.95] font-semibold tracking-[-0.04em] tabular-nums ${
                  item.key === 'total' ? 'text-punchy' : 'text-ink'
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Transition seed={24} />
    </section>
  )
}
