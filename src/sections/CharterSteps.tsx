import { charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Transition } from '../components/Transition'

export function CharterSteps() {
  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 pt-20 pb-40 md:pt-24 md:pb-48">
        <SectionHeading
          title={content.steps.title}
          titleAccent={content.steps.titleAccent}
          intro={content.steps.intro}
        />

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {charterSteps.map((step) => (
            <li key={step.number} className="border-t border-line pt-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-strong text-base font-semibold text-white">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <WhatsAppButton
            need="default"
            label={content.steps.cta}
            variant="secondary"
            fallbackHref="#kontak"
          />
        </div>
      </div>

      <Transition variant="sweep" flip layers={['text-brand-strong', 'text-white']} />
    </section>
  )
}
