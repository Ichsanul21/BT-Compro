import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { content, services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="layanan" className="relative py-5 md:py-6">
      <div className="shell">
        <div className="card-slide">
          <SectionHeading
            kicker={content.services.kicker}
            title={content.services.title}
            titleAccent={content.services.titleAccent}
            intro={content.services.intro}
            ghost={content.services.ghost}
          />

          <div className="relative z-10 mt-12 grid gap-x-12 md:grid-cols-2">
            {services.map((service, index) => (
              <article key={service.id} className="flex gap-4 py-4 md:py-5">
                <span className="arrow-dot" aria-hidden="true">
                  <ChevronRight size={20} strokeWidth={2.5} />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="label-mono text-steel-600">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="text-[clamp(1.15rem,2vw,1.45rem)] leading-tight font-bold tracking-[-0.02em] text-navy-900">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.65] text-steel-600">{service.body}</p>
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
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
