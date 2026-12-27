import { ArrowUpRight } from 'lucide-react'
import { content, services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="layanan" className="bg-white py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            title={content.services.title}
            titleAccent={content.services.titleAccent}
            intro={content.services.intro}
          />
        </div>

        <div className="border-t border-line">
          {services.map((service) => (
            <article key={service.id} className="border-b border-line py-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[clamp(1.3rem,2.2vw,1.7rem)] leading-tight font-bold tracking-[-0.02em] text-navy-900">
                  {service.title}
                </h3>
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand" />
              </div>
              <p className="mt-3 max-w-[56ch] text-base leading-[1.65] text-steel-600">{service.body}</p>
              {service.link ? (
                <a
                  href={service.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-strong transition-colors hover:text-brand-dark"
                >
                  {service.link.label}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
