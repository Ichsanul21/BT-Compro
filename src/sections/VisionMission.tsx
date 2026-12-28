import { content } from '../data/content'
import { Transition } from '../components/Transition'

export function VisionMission() {
  const copy = content.visionMission

  return (
    <section aria-label="Visi dan Misi" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 pt-10 pb-40 md:pt-12 md:pb-48">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-white md:grid-cols-2">
          <article className="relative flex min-h-[280px] flex-col justify-between overflow-hidden border-b border-line p-8 sm:p-10 md:min-h-[340px] md:border-r md:border-b-0">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-lemonade/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full border-2 border-cherry/15"
            />

            <div className="relative flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cherry font-mono text-sm font-medium text-cream">
                01
              </span>
              <span className="label-mono tracking-[0.12em] text-cherry uppercase">{copy.visionLabel}</span>
            </div>

            <p className="relative mt-10 max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.25] font-semibold tracking-[-0.025em] text-balance text-ink">
              {copy.vision}
            </p>
          </article>

          <article className="relative flex min-h-[280px] flex-col justify-between overflow-hidden p-8 sm:p-10 md:min-h-[340px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full border-[22px] border-lemonade/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-10 bottom-10 h-24 w-24 rounded-full bg-cherry/10"
            />

            <div className="relative flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cherry font-mono text-sm font-medium text-cherry">
                02
              </span>
              <span className="label-mono tracking-[0.12em] text-cherry uppercase">{copy.missionLabel}</span>
            </div>

            <p className="relative mt-10 max-w-[24ch] text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.25] font-semibold tracking-[-0.025em] text-balance text-ink">
              {copy.mission}
            </p>
          </article>
        </div>
      </div>

      <Transition seed={43} />
    </section>
  )
}
