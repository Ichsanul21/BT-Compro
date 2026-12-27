import { fleet } from '../data/fleet'

export function FleetMarquee() {
  const names = fleet.map((vessel) => vessel.name)

  return (
    <div className="marquee relative overflow-hidden rounded-[2rem] bg-navy-950 py-4" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {names.map((name) => (
              <li
                key={`${copy}-${name}`}
                className="flex shrink-0 items-center font-mono text-xs tracking-[0.02em] text-steel-300"
              >
                <span className="px-4">{name}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
