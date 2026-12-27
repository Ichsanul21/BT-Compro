import { ChevronRight } from 'lucide-react'
import { content } from '../data/content'
import { fleet, getFleetStats } from '../data/fleet'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'

const stats = getFleetStats(fleet)

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-paper">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-brand-soft"
      />

      <div className="shell grid gap-12 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pt-36 lg:pb-24">
        <Reveal>
          <h1 className="text-[clamp(2.5rem,5.6vw,4.7rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-navy-900 uppercase">
            {content.hero.titleLead}{' '}
            <span className="block text-brand">{content.hero.titleAccent}</span>
          </h1>
          <span className="rule-red mt-7" aria-hidden="true" />
          <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.65] text-steel-600 sm:text-lg">
            {content.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton
              need="default"
              label={content.hero.ctaQuote}
              variant="primary"
              fallbackHref="#kontak"
            />
            <a href="#tentang" className="btn-secondary">
              {content.hero.ctaAbout}
              <span className="arrow-dot h-6 w-6" aria-hidden="true">
                <ChevronRight size={14} strokeWidth={2.5} />
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <span aria-hidden="true" className="absolute -top-6 -right-6 h-36 w-36 rounded-full bg-brand sm:h-44 sm:w-44" />
          <span
            aria-hidden="true"
            className="absolute -bottom-6 -left-5 h-24 w-24 rounded-full border-[10px] border-brand/25"
          />

          <div className="hero-media relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <Media
              src={content.hero.mediaSrc}
              alt={content.hero.mediaAlt}
              width={1200}
              height={675}
              priority
              className="relative overflow-hidden rounded-t-[11rem] rounded-b-[2rem]"
              imgClassName="h-[340px] w-full object-cover sm:h-[440px] lg:h-[560px]"
            />
            <div className="absolute right-5 bottom-5 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-brand-strong text-center text-white shadow-[0_18px_40px_-20px_rgba(7,16,31,0.85)]">
              <span className="text-3xl leading-none font-extrabold tracking-[-0.04em]">{stats.total}</span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.08em] uppercase">kapal</span>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-[520px] text-xs leading-relaxed text-steel-600 lg:mx-0">
            {content.hero.mediaCaption}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
