import { charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function CharterSteps() {
  return (
    <section className="border-y border-line bg-paper-raised py-20 md:py-24">
      <div className="shell">
        <SectionHeading
          kicker={content.steps.kicker}
          title={content.steps.title}
          intro={content.steps.intro}
        />

        <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {charterSteps.map((step, index) => (
            <li key={step.number} className="bg-paper-raised p-6 md:p-7">
              <Reveal delay={index * 70}>
                <p className="font-mono text-4xl leading-none font-medium text-brand" aria-hidden="true">
                  {step.number}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-navy-900">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-steel-600">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <WhatsAppButton need="default" label={content.steps.cta} variant="primary" fallbackHref="#kontak" />
        </div>
      </div>
    </section>
  )
}
