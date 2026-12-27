import { charterSteps, content } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Wave } from '../components/Wave'

export function CharterSteps() {
  return (
    <section className="relative overflow-hidden bg-ice py-20 text-navy md:py-28">
      <Wave fill="text-white" />

      <div className="shell relative z-10 pt-4">
        <SectionHeading
          title={content.steps.title}
          titleAccent={content.steps.titleAccent}
          intro={content.steps.intro}
        />

        <div className="relative mt-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-4 left-0 hidden h-[140px] w-full lg:block"
          >
            <path
              d="M30,82 C220,10 350,102 560,56 C760,14 900,96 1170,34"
              fill="none"
              stroke="#f40001"
              strokeWidth="2"
              strokeDasharray="7 9"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>

          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {charterSteps.map((step, index) => (
              <li key={step.number} className={index % 2 === 1 ? 'lg:translate-y-8' : ''}>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-strong font-display text-2xl font-bold text-white shadow-[0_14px_30px_-16px_rgba(197,0,0,0.8)]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[0.03em] uppercase">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[32ch] text-[15px] leading-[1.7] text-steel-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <WhatsAppButton
            need="default"
            label={content.steps.cta}
            variant="secondary"
            fallbackHref="#kontak"
          />
        </div>
      </div>
    </section>
  )
}
