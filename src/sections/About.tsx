import { ArrowUpRight } from 'lucide-react'
import { company, content, history } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Media } from '../components/Media'

export function About() {
  const about = content.about

  return (
    <section id="tentang" className="relative py-5 md:py-6">
      <div className="shell">
        <div className="card-slide">
          <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                kicker={about.kicker}
                title={about.title}
                titleAccent={about.titleAccent}
                ghost={about.ghost}
              />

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
                imgClassName="h-[300px] w-full rounded-t-[7rem] rounded-b-[2rem] object-cover sm:h-[380px]"
              />
            </div>

            <div className="flex flex-col gap-6 lg:pt-16">
              <div className="rounded-[2rem] border border-line bg-paper p-6 sm:p-8">
                <p className="label-mono text-brand-strong">{about.timelineLabel}</p>
                <ol className="mt-5 flex flex-col gap-6">
                  {history.map((item) => (
                    <li key={item.period}>
                      <div className="flex items-center gap-4">
                        <span className="text-4xl font-extrabold tracking-[-0.04em] text-brand">{item.period}</span>
                        <span aria-hidden="true" className="h-2 flex-1 rounded-full bg-navy-950" />
                        <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full bg-brand" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-navy-900">{item.title}</h3>
                      <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.65] text-steel-600">{item.body}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="on-dark relative overflow-hidden rounded-[2rem] bg-navy-950 p-6 text-paper sm:p-8">
                <span aria-hidden="true" className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand/25" />
                <div className="relative z-10">
                  <p className="label-mono text-red-on-dark">{about.groupLabel}</p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-paper">
                    {company.shipyard.name}
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-[15px] leading-[1.65] text-steel-300">
                    {company.shipyard.description}
                  </p>
                  <a
                    href={company.shipyard.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-inverse mt-5 min-h-11 px-5 text-sm"
                  >
                    {about.groupLink}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
