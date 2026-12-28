import { clients, clientLogos, content } from '../data/content'
import { Transition } from '../components/Transition'

function ClientCard({ name }: { name: string }) {
  const logo = clientLogos[name]

  return (
    <li className="w-[176px] shrink-0 sm:w-[200px]">
      <div className="flex h-[132px] flex-col items-center justify-center rounded-[1.25rem] border border-line bg-white px-4 py-4 text-center">
        {logo ? (
          <>
            <span className="flex h-12 w-full items-center justify-center">
              <img
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                decoding="async"
                className="h-auto max-h-12 w-auto max-w-[132px] object-contain"
              />
            </span>
            <span className="mt-3 text-[13px] leading-snug font-medium text-ink">{name}</span>
          </>
        ) : (
          <span className="text-[13px] leading-snug font-semibold text-ink">{name}</span>
        )}
      </div>
    </li>
  )
}

export function Clients() {
  return (
    <section aria-label="Klien" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 grid gap-8 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink">
            {content.clients.title} <span className="text-punchy">{content.clients.titleAccent}</span>
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-ink-soft">
            {content.clients.intro}
          </p>
        </div>

        <div className="clients-marquee min-w-0">
          <div className="clients-track">
            <ul className="clients-group flex shrink-0 gap-4 pr-4">
              {clients.map((name) => (
                <ClientCard key={name} name={name} />
              ))}
            </ul>
            <ul className="clients-group clients-copy flex shrink-0 gap-4 pr-4" aria-hidden="true">
              {clients.map((name) => (
                <ClientCard key={`copy-${name}`} name={name} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Transition seed={119} />
    </section>
  )
}
