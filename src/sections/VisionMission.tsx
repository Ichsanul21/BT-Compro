import { content } from '../data/content'
import { Transition } from '../components/Transition'

export function VisionMission() {
  const copy = content.visionMission

  return (
    <section aria-label="Visi dan Misi" className="relative overflow-hidden bg-cream text-ink">
      <div className="shell relative z-10 grid gap-6 pt-8 pb-36 md:pt-10 md:pb-44 md:grid-cols-2">
        <article className="rounded-[2rem] border border-line bg-white px-8 py-8 sm:px-10 sm:py-10">
          <p className="label-mono tracking-[0.12em] text-cherry uppercase">{copy.visionLabel}</p>
          <p className="mt-4 text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug font-semibold tracking-[-0.025em] text-balance text-ink">
            {copy.vision}
          </p>
        </article>

        <article className="rounded-[2rem] border border-line bg-white px-8 py-8 sm:px-10 sm:py-10">
          <p className="label-mono tracking-[0.12em] text-cherry uppercase">{copy.missionLabel}</p>
          <p className="mt-4 text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug font-semibold tracking-[-0.025em] text-balance text-ink">
            {copy.mission}
          </p>
        </article>
      </div>

      <Transition seed={43} />
    </section>
  )
}
