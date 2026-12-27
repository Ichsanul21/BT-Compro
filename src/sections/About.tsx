import { ArrowUpRight } from 'lucide-react'
import { company, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Media } from '../components/Media'
import { Transition } from '../components/Transition'

export function About() {
  const about = content.about

  return (
    <section id="tentang" className="relative overflow-x-clip bg-cream text-cherry">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 h-72 w-72 rounded-full bg-lemonade sm:h-96 sm:w-96"
      />

      <div className="shell relative z-10 grid gap-12 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading title={about.title} titleAccent={about.titleAccent} />

          <div className="mt-6 space-y-5 text-[17px] leading-[1.75] text-cherry/75">
            <p>{about.body1}</p>
            <p>{about.body2}</p>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {about.pills.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-line bg-cream px-4 py-2 font-mono text-[11px] tracking-[0.03em] text-cherry"
              >
                {pill}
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

      <Transition
        variant="ribbons"
        layers={['text-lemonade', 'text-punchy', 'text-cherry-dark', 'text-cherry']}
      />
    </section>
  )
}
