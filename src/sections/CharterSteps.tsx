import { chapters, charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function CharterSteps() {
  return (
    <section className="border-b border-line bg-white py-20 text-navy-950 md:py-28">
      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.process.number} label={chapters.process.label} />
          </div>
        </div>

        <div>
          <SectionHeading
            title={content.steps.title}
            titleAccent={content.steps.titleAccent}
            intro={content.steps.intro}
          />

          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {charterSteps.map((step) => (
              <li key={step.number} className="border-t border-navy-950 pt-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-brand-strong">{step.number}</span>
                <h3 className="mt-4 text-lg font-medium tracking-[-0.01em] text-navy-950">{step.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-steel-600">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-11">
            <WhatsAppButton
              need="default"
              label={content.steps.cta}
              variant="secondary"
              fallbackHref="#kontak"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
