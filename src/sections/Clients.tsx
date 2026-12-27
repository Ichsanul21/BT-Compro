import { clients, content } from '../data/content'
import { Transition } from '../components/Transition'

export function Clients() {
  return (
    <section aria-label="Klien" className="relative overflow-x-clip bg-cream text-cherry">
      <div className="shell relative z-10 grid gap-8 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-cherry">
            {content.clients.title} <span className="text-punchy">{content.clients.titleAccent}</span>
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-cherry/75">
            {content.clients.intro}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {clients.map((name) => (
            <li
              key={name}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-lemonade px-5 py-2.5 text-sm font-medium text-cherry"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>

      <Transition
        variant="ribbons"
        flip
        layers={['text-lemonade', 'text-punchy', 'text-cherry-dark', 'text-cherry']}
      />
    </section>
  )
}
