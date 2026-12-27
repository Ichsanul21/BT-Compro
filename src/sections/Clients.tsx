import { clients, content } from '../data/content'

export function Clients() {
  return (
    <section aria-label="Klien" className="border-y border-line bg-white py-14 md:py-16">
      <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-navy-900 uppercase">
            {content.clients.title} <span className="text-brand">{content.clients.titleAccent}</span>
          </h2>
          <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.6] text-steel-600">{content.clients.intro}</p>
        </div>

        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
          {clients.map((name) => (
            <li
              key={name}
              className="flex min-h-12 items-center gap-3 border-b border-line py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy-900"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
