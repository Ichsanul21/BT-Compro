import { ArrowUpRight } from 'lucide-react'
import { content, services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function Services() {
  return (
    <section id="layanan" className="py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          kicker={content.services.kicker}
          title={content.services.title}
          intro={content.services.intro}
        />

        <div className="mt-12 border-t border-line">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="grid gap-3 border-b border-line py-7 md:grid-cols-[72px_1.1fr_1.3fr] md:items-start md:gap-8">
                <p className="label-mono text-brand-strong">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="text-[clamp(1.25rem,2vw,1.6rem)] leading-tight font-semibold tracking-[-0.02em] text-navy-900">
                  {service.title}
                </h3>
                <div>
                  <p className="max-w-[56ch] text-base leading-[1.65] text-steel-600">{service.body}</p>
                  {service.link ? (
                    <a
                      href={service.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-strong transition-colors hover:text-brand-dark"
                    >
                      {service.link.label}
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
