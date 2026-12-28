import { content } from '../data/content'
import { Transition } from '../components/Transition'

export function VisionMission() {
  const copy = content.visionMission

  return (
    <section aria-label="Visi dan Misi" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 pt-12 pb-40 md:pt-16 md:pb-48">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
            {copy.titleLead} <span className="text-punchy">{copy.titleAccent}</span>
          </h2>
          <span aria-hidden="true" className="mb-2 hidden h-1.5 w-20 rounded-full bg-cherry sm:block" />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-lemonade/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-16 h-40 w-40 rounded-full border-2 border-cherry/15"
            />

            <div className="relative flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cherry font-mono text-sm font-semibold text-cream">
                01
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-cherry uppercase">
                {copy.visionLabel}
              </span>
            </div>

            <p className="relative mt-7 max-w-[24ch] text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.35] font-semibold tracking-[-0.025em] text-balance text-ink">
              {copy.vision}
            </p>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full border-[18px] border-lemonade/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-16 h-40 w-40 rounded-full bg-cherry/10"
            />

            <div className="relative flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cherry font-mono text-sm font-semibold text-cherry">
                02
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-cherry uppercase">
                {copy.missionLabel}
              </span>
            </div>

            <p className="relative mt-7 max-w-[26ch] text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.35] font-semibold tracking-[-0.025em] text-balance text-ink">
              {copy.mission}
            </p>
          </article>
        </div>
      </div>

      <Transition seed={43} />
    </section>
  )
}
