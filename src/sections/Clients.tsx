import { clients, clientLogos, content } from '../data/content'
import { Transition } from '../components/Transition'

function ClientCard({ name, wide = false }: { name: string; wide?: boolean }) {
  const logo = clientLogos[name]

  return (
    <li className={`shrink-0 ${wide ? 'w-[clamp(300px,46vw,608px)]' : 'w-[clamp(280px,30vw,400px)]'}`}>
      <div className="flex h-[148px] flex-col items-center justify-center rounded-[1.5rem] border border-line bg-white px-6 py-5 text-center sm:h-[164px]">
        {logo ? (
          <>
            <span className="flex h-14 w-full items-center justify-center sm:h-16">
              <img
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                decoding="async"
                className="h-auto max-h-14 w-auto max-w-[156px] object-contain sm:max-h-16 sm:max-w-[196px]"
              />
            </span>
            <span className="mt-3 text-sm leading-snug font-medium text-ink sm:text-[15px]">{name}</span>
          </>
        ) : (
          <span className="text-[15px] leading-snug font-semibold text-ink sm:text-base">{name}</span>
        )}
      </div>
    </li>
  )
}

function MarqueeRow({ names, seconds, wide = false }: { names: readonly string[]; seconds: number; wide?: boolean }) {
  return (
    <div className="clients-row">
      <div className="clients-track" style={{ animationDuration: `${seconds}s` }}>
        <ul className="clients-group flex shrink-0 gap-4 pr-4">
          {names.map((name) => (
            <ClientCard key={name} name={name} wide={wide} />
          ))}
        </ul>
        <ul className="clients-group clients-copy flex shrink-0 gap-4 pr-4" aria-hidden="true">
          {names.map((name) => (
            <ClientCard key={`copy-${name}`} name={name} wide={wide} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Clients() {
  const [accentBefore, accentAfter] = content.clients.titleAccent.split('batu bara')

  return (
    <section aria-label="Klien" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 pt-20 pb-40 md:pt-24 md:pb-48">
        <div className="text-center">
          <h2 className="mx-auto text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink">
            {content.clients.title}{' '}
            <span className="text-punchy">
              {accentBefore}
              <span className="whitespace-nowrap">batu bara</span>
              {accentAfter}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-[15px] leading-[1.65] text-ink-soft">
            {content.clients.intro}
          </p>
        </div>

        <div className="clients-marquee mt-10 flex flex-col gap-4 sm:mt-12">
          <MarqueeRow names={clients.slice(0, 3)} seconds={30} />
          <MarqueeRow names={clients.slice(3)} seconds={36} wide />
        </div>
      </div>

      <Transition seed={119} />
    </section>
  )
}
