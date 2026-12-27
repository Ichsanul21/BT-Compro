import type { FleetCategory } from '../data/fleet'
import { content } from '../data/content'

type FleetFilterProps = {
  value: FleetCategory
  onChange: (category: FleetCategory) => void
  counts: Record<FleetCategory, number>
  label: string
}

export function FleetFilter({ value, onChange, counts, label }: FleetFilterProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {content.fleet.categories.map((category) => {
        const key = category.key as FleetCategory
        const active = value === key
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(key)}
            data-filter={key}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
              active
                ? 'border-navy-900 bg-navy-900 text-paper'
                : 'border-line bg-paper text-navy-900 hover:border-navy-900'
            }`}
          >
            {category.label}
            <span className={`font-mono text-[11px] font-medium ${active ? 'text-red-on-dark' : 'text-steel-600'}`}>
              {counts[key]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
