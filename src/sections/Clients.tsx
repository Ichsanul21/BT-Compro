import { chapters, clients, content } from '../data/content'
import { ChapterLabel } from '../components/ChapterLabel'

export function Clients() {
  return (
    <section aria-label="Klien" className="border-b border-line bg-sand py-16 text-navy-950 md:py-20">
      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.clients.number} label={chapters.clients.label} />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.15] font-light tracking-[-0.03em] text-navy-950">
              {content.clients.title}{' '}
              <span className="font-normal text-brand">{content.clients.titleAccent}</span>
            </h2>
            <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.65] text-steel-600">
              {content.clients.intro}
            </p>
          </div>

          <ul className="border-t border-line">
            {clients.map((name) => (
              <li
                key={name}
                className="flex min-h-12 items-center gap-4 border-b border-line py-3 text-[15px] font-medium text-navy-950"
              >
                <span aria-hidden="true" className="h-px w-4 shrink-0 bg-brand" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
