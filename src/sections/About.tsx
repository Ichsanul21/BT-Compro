import { ArrowUpRight } from 'lucide-react'
import { company, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Media } from '../components/Media'
import { Transition } from '../components/Transition'

export function About() {
  const about = content.about

  return (
    <section id="tentang" className="relative overflow-hidden bg-cream text-ink">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 hidden h-96 w-96 rounded-full bg-lemonade lg:block"
      />

      <div className="shell relative z-10 grid gap-12 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading title={about.title} titleAccent={about.titleAccent} />

          <p className="mt-6 text-[17px] leading-[1.75] text-ink-soft">{about.body}</p>

          <ul className="mt-6 space-y-3 border-t border-line pt-5 text-[15px] leading-[1.7] text-ink-soft">
            {about.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-punchy"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <a
              href={company.shipyard.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-dark"
            >
              {about.groupLink}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-4 h-36 w-36 rounded-full bg-punchy sm:h-48 sm:w-48"
          />
          <Media
            src={about.mediaSrc}
            alt={about.mediaAlt}
            width={about.mediaWidth}
            height={about.mediaHeight}
            caption={about.mediaCaption}
            className="relative"
            imgClassName="h-[360px] w-full rounded-[2.5rem_6rem_2.5rem_6rem] object-cover sm:h-[500px] sm:rounded-[3rem_8rem_3rem_8rem]"
          />
        </div>
      </div>

      <Transition seed={37} />
    </section>
  )
}
