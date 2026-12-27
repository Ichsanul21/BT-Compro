import { ArrowUpRight } from 'lucide-react'
import { company, content, history } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Media } from '../components/Media'

export function About() {
  const about = content.about
  const beginning = history[0]

  return (
    <section id="tentang" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -left-4 h-32 w-32 rounded-full bg-brand sm:h-40 sm:w-40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -bottom-4 h-24 w-24 rounded-full border-[10px] border-brand/25"
          />
          <Media
            className="relative"
            src={about.mediaSrc}
            alt={about.mediaAlt}
            width={about.mediaWidth}
            height={about.mediaHeight}
            caption={about.mediaCaption}
            imgClassName="h-[380px] w-full rounded-t-[11rem] rounded-b-[2rem] object-cover sm:h-[500px] lg:h-[580px]"
          />
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading title={about.title} titleAccent={about.titleAccent} />

          <div className="mt-6 space-y-5 text-[17px] leading-[1.7] text-steel-600">
            <p>{about.body1}</p>
            <p>{about.body2}</p>
          </div>

          <div className="mt-8 border-l-2 border-brand pl-5">
            <p className="label-mono text-brand-strong">{about.factLabel}</p>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.65] text-navy-900">
              <span className="mr-2 text-2xl font-extrabold tracking-[-0.03em] text-brand">
                {beginning.period}
              </span>
              {beginning.body}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="label-mono text-steel-600">{about.groupLabel}</p>
              <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-navy-900">
                {company.shipyard.name}
              </h3>
              <p className="mt-1 max-w-[44ch] text-sm leading-relaxed text-steel-600">
                {company.shipyard.description}
              </p>
            </div>
            <a
              href={company.shipyard.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary min-h-11 shrink-0 px-5 text-sm"
            >
              {about.groupLink}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
