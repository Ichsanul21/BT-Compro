import { ArrowUpRight } from 'lucide-react'
import { content, services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Media } from '../components/Media'
import { Transition } from '../components/Transition'

export function Services() {
  const media = content.services

  return (
    <section id="layanan" className="relative overflow-x-clip bg-cream text-cherry">
      <div className="shell relative z-10 grid gap-14 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[0.94fr_1.06fr] lg:items-start lg:gap-16">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 -left-5 h-32 w-32 rounded-full bg-lemonade sm:h-44 sm:w-44"
          />
          <Media
            src={media.mediaSrc}
            alt={media.mediaAlt}
            width={1200}
            height={675}
            caption={media.mediaCaption}
            className="relative"
            imgClassName="h-[320px] w-full rounded-[6rem_2.5rem_6rem_2.5rem] object-cover sm:h-[420px]"
          />
          <div className="absolute -right-2 bottom-16 h-32 w-32 overflow-hidden rounded-full border-4 border-cream shadow-[var(--shadow-soft)] sm:h-40 sm:w-40 lg:bottom-20 lg:h-44 lg:w-44">
            <img
              src={media.insetSrc}
              alt={media.insetAlt}
              width={1400}
              height={1050}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            title={content.services.title}
            titleAccent={content.services.titleAccent}
            intro={content.services.intro}
          />

          <div className="mt-8">
            {services.map((service) => (
              <article key={service.id} className="flex gap-4 border-b border-line py-6 first:border-t">
                <span aria-hidden="true" className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-punchy" />
                <div>
                  <h3 className="text-xl leading-snug font-semibold tracking-[-0.02em] text-cherry">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-[15px] leading-[1.7] text-cherry/75">{service.body}</p>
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

      <Transition variant="sweep" layers={['text-cherry', 'text-cream']} />
    </section>
  )
}
