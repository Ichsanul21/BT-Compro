import { clients, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Clients() {
  return (
    <section aria-label={content.clients.kicker} className="relative py-5 md:py-6">
      <div className="shell">
        <div className="card-slide">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
            <div className="on-dark relative overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-paper sm:p-10 lg:p-12">
              <span aria-hidden="true" className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-brand" />
              <span aria-hidden="true" className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full border-[14px] border-paper/10" />
              <div className="relative z-10">
                <SectionHeading
                  tone="dark"
                  kicker={content.clients.kicker}
                  title={content.clients.title}
                  titleAccent={content.clients.titleAccent}
                  intro={content.clients.intro}
                  ghost={content.clients.ghost}
                />
              </div>
            </div>

            <ul className="flex flex-col justify-center gap-3">
              {clients.map((name, index) => (
                <li
                  key={name}
                  className="flex items-center gap-4 rounded-[1.4rem] border border-line bg-paper px-5 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-strong text-xs font-semibold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[15px] font-bold tracking-[-0.01em] text-navy-900">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
