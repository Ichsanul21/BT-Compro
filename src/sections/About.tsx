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

          <div className="mt-6 space-y-5 text-[17px] leading-[1.75] text-ink-soft">
            <p>{about.body1}</p>
            <p>{about.body2}</p>
            <p>{about.body3}</p>
          </div>

          <dl className="mt-7 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <dt className="label-mono tracking-[0.1em] text-ink-soft uppercase">Visi</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink">{about.vision}</dd>
            </div>
            <div>
              <dt className="label-mono tracking-[0.1em] text-ink-soft uppercase">Misi</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink">{about.mission}</dd>
            </div>
          </dl>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {about.pills.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-line bg-cream px-4 py-2 font-mono text-[11px] tracking-[0.03em] text-ink"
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

      <Transition seed={37} />
    </section>
  )
}
