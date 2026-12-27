import { ArrowUpRight } from 'lucide-react'
import { chapters, company, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'
import { Media } from '../components/Media'

export function About() {
  const about = content.about

  return (
    <section id="tentang" className="border-b border-line bg-white py-20 text-navy-950 md:py-28">
      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.about.number} label={chapters.about.label} />
          </div>
        </div>

        <div>
          <SectionHeading title={about.title} titleAccent={about.titleAccent} />

          <div className="mt-9 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
            <div>
              <div className="space-y-5 text-[17px] leading-[1.75] text-steel-600">
                <p>{about.body1}</p>
                <p>{about.body2}</p>
              </div>

              <dl className="mt-8 border-t border-line">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3.5">
                    <dt className="label-mono tracking-[0.12em] text-steel-600 uppercase">{fact.label}</dt>
                    <dd className="text-[15px] text-navy-950">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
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

            <div>
              <div className="photo-frame relative">
                <Media
                  src={about.mediaSrc}
                  alt={about.mediaAlt}
                  width={about.mediaWidth}
                  height={about.mediaHeight}
                  className="overflow-hidden"
                  imgClassName="h-[360px] w-full object-cover sm:h-[480px]"
                />
              </div>
              <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-steel-600 uppercase">
                {about.mediaCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
