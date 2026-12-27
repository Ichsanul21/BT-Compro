import { charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function CharterSteps() {
  return (
    <section className="relative py-5 md:py-6">
      <div className="shell">
        <div className="card-dark on-dark">
          <SectionHeading
            tone="dark"
            kicker={content.steps.kicker}
            title={content.steps.title}
            titleAccent={content.steps.titleAccent}
            intro={content.steps.intro}
            ghost={content.steps.ghost}
          />

          <div className="relative z-10 mt-12">
            <span
              aria-hidden="true"
              className="absolute top-8 right-[12%] left-[12%] hidden border-t-2 border-dashed border-brand lg:block"
            />
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {charterSteps.map((step) => (
                <li key={step.number} className="relative flex flex-col items-start lg:items-center lg:text-center">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-paper bg-navy-900 text-xl font-bold tracking-[-0.02em] text-brand">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-paper">{step.title}</h3>
                  <p className="mt-2 max-w-[30ch] text-[15px] leading-[1.6] text-steel-300">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative z-10 mt-11">
            <WhatsAppButton need="default" label={content.steps.cta} variant="primary" fallbackHref="#kontak" />
          </div>
        </div>
      </div>
    </section>
  )
}
