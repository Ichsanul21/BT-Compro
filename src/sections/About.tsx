import { ArrowUpRight } from 'lucide-react'
import { company, content, history } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Media } from '../components/Media'

export function About() {
  const about = content.about

  return (
    <section id="tentang" className="py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading kicker={about.kicker} title={about.title} />

          <Reveal delay={80}>
            <div className="mt-6 space-y-5 text-[17px] leading-[1.7] text-steel-600">
              <p>{about.body1}</p>
              <p>{about.body2}</p>
            </div>
            <Media
              className="mt-9"
              src={about.mediaSrc}
              alt={about.mediaAlt}
              width={about.mediaWidth}
              height={about.mediaHeight}
              caption={about.mediaCaption}
            />
          </Reveal>
        </div>

        <div className="lg:pt-16">
          <Reveal delay={140}>
            <p className="label-mono text-brand-strong">{about.timelineLabel}</p>
            <ol className="mt-5 border-t border-line">
              {history.map((item) => (
                <li key={item.period} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[96px_1fr] sm:gap-6">
                  <p className="font-mono text-2xl leading-none font-medium text-brand">{item.period}</p>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-navy-900">{item.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.65] text-steel-600">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 border border-line bg-paper-raised p-6 md:p-7">
              <p className="label-mono text-steel-600">{about.groupLabel}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-navy-900">
                {company.shipyard.name}
              </h3>
              <p className="mt-2 max-w-[44ch] text-[15px] leading-[1.65] text-steel-600">
                {company.shipyard.description}
              </p>
              <a
                href={company.shipyard.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-strong transition-colors hover:text-brand-dark"
              >
                {about.groupLink}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
