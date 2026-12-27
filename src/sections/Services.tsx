import { ArrowUpRight } from 'lucide-react'
import { chapters, content, services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'

export function Services() {
  return (
    <section id="layanan" className="border-b border-line bg-sand py-20 text-navy-950 md:py-28">
      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.services.number} label={chapters.services.label} />
          </div>
        </div>

        <div>
          <SectionHeading
            title={content.services.title}
            titleAccent={content.services.titleAccent}
            intro={content.services.intro}
          />

          <div className="mt-10 border-t border-line">
            {services.map((service) => (
              <article
                key={service.id}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-[280px_1fr] md:gap-8"
              >
                <h3 className="text-xl font-medium tracking-[-0.015em] text-navy-950">{service.title}</h3>
                <div>
                  <p className="max-w-[58ch] text-[15px] leading-[1.75] text-steel-600">{service.body}</p>
                  {service.link ? (
                    <a
                      href={service.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link-dark mt-1"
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
