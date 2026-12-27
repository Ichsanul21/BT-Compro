import { clients, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function Clients() {
  return (
    <section aria-label={content.clients.kicker} className="py-20 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <SectionHeading
          kicker={content.clients.kicker}
          title={content.clients.title}
          intro={content.clients.intro}
        />

        <Reveal>
          <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {clients.map((name, index) => (
              <li
                key={name}
                className="flex items-baseline gap-3 border-b border-line py-4 text-[15px] font-medium text-navy-900"
              >
                <span className="label-mono text-steel-600">{String(index + 1).padStart(2, '0')}</span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
