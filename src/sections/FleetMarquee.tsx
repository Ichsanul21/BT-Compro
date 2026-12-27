import { fleet } from '../data/fleet'

export function FleetMarquee() {
  const names = fleet.map((vessel) => vessel.name)

  return (
    <div className="marquee border-y border-line-dark bg-navy-950 py-3.5" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {names.map((name) => (
              <li
                key={`${copy}-${name}`}
                className="flex shrink-0 items-center font-mono text-[11px] tracking-[0.06em] text-steel-300 uppercase"
              >
                <span className="px-4">{name}</span>
                <span className="h-1 w-1 rounded-full bg-brand" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
