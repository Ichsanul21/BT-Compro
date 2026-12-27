import { fleet, getFleetStats } from '../data/fleet'
import { company, content } from '../data/content'
import { Transition } from '../components/Transition'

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
    <section aria-label="Ringkasan armada" className="relative overflow-x-clip bg-cream text-cherry">
      <div className="shell relative z-10 flex min-h-[300px] items-center pt-10 pb-36 sm:min-h-[340px] sm:pt-12 sm:pb-44">
        <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col-reverse ${
                index > 0 ? 'lg:border-line lg:border-l lg:pl-6' : ''
              }`}
            >
              <dt className="label-mono mt-2.5 tracking-[0.12em] text-cherry/80 uppercase">{item.label}</dt>
              <dd
                data-stat={item.key}
                className={`text-[clamp(2.6rem,5.2vw,4.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] tabular-nums ${
                  item.key === 'total' ? 'text-punchy' : 'text-cherry'
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Transition variant="dip" layers={['text-punchy', 'text-cream']} />
    </section>
  )
}
