import { content } from '../data/content'
import { Transition } from '../components/Transition'

export function VisionMission() {
  const copy = content.visionMission

  return (
    <section aria-label="Visi dan Misi" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 grid gap-10 pt-12 pb-40 md:pt-16 md:pb-48 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -left-20 hidden h-56 w-56 rounded-full bg-lemonade/45 lg:block"
          />
          <div className="relative">
            <h2 className="text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-ink">
              {copy.titleLead}
              <span className="block text-punchy">{copy.titleAccent}</span>
            </h2>
            <span aria-hidden="true" className="mt-6 block h-1.5 w-16 rounded-full bg-cherry" />
            <span
              aria-hidden="true"
              className="mt-10 hidden h-28 w-28 rounded-full border-2 border-cherry/20 lg:block"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8">
          <article className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-lemonade/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-14 h-48 w-48 rounded-full border-2 border-cherry/15"
            />

            <div className="relative flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cherry font-mono text-sm font-semibold text-cream">
                01
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-cherry uppercase">
                {copy.visionLabel}
              </span>
            </div>

            <p className="relative mt-6 max-w-[24ch] text-[clamp(1.75rem,3.1vw,2.6rem)] leading-[1.24] font-semibold tracking-[-0.03em] text-balance text-ink">
              {copy.vision}
            </p>
          </article>

          <article className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10 lg:ml-14 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full border-[22px] border-lemonade/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-8 bottom-8 h-24 w-24 rounded-full bg-cherry/10"
            />

            <div className="relative flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cherry font-mono text-sm font-semibold text-cherry">
                02
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-cherry uppercase">
                {copy.missionLabel}
              </span>
            </div>

            <p className="relative mt-6 max-w-[26ch] text-[clamp(1.75rem,3.1vw,2.6rem)] leading-[1.24] font-semibold tracking-[-0.03em] text-balance text-ink">
              {copy.mission}
            </p>
          </article>
        </div>
      </div>

      <Transition seed={43} />
    </section>
  )
}
