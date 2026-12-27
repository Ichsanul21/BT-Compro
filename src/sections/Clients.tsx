import { clients, content } from '../data/content'
import { Wave } from '../components/Wave'

export function Clients() {
  return (
    <section aria-label="Klien" className="relative overflow-hidden bg-white pb-16 pt-24 text-navy md:pb-20 md:pt-28">
      <Wave fill="text-navy" />

      <div className="shell relative z-10 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.96] font-bold tracking-[0.005em] text-navy uppercase">
            {content.clients.title} <span className="text-brand">{content.clients.titleAccent}</span>
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-steel-600">
            {content.clients.intro}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {clients.map((name) => (
            <li
              key={name}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-ice px-5 py-2.5 text-sm font-semibold text-navy"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
