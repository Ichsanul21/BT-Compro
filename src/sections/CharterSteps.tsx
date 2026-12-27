import { charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function CharterSteps() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white md:py-28">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/15"
      />

      <div className="shell relative z-10">
        <SectionHeading
          tone="dark"
          title={content.steps.title}
          titleAccent={content.steps.titleAccent}
          intro={content.steps.intro}
        />

        <div className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute top-8 right-[12%] left-[12%] hidden border-t-2 border-dashed border-brand/70 lg:block"
          />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {charterSteps.map((step) => (
              <li key={step.number} className="relative flex flex-col items-start lg:items-center lg:text-center">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-line-dark bg-navy-800 text-xl font-bold tracking-[-0.02em] text-brand">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="mt-2 max-w-[30ch] text-[15px] leading-[1.6] text-steel-300">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12">
          <WhatsAppButton need="default" label={content.steps.cta} variant="primary" fallbackHref="#kontak" />
        </div>
      </div>
    </section>
  )
}
