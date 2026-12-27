import { ArrowDownRight } from 'lucide-react'
import { company, content } from '../data/content'
import { fleet, getFleetStats } from '../data/fleet'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'

const stats = getFleetStats(fleet)

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-abyss text-white">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-[-10%] h-px w-[55%] bg-line-dark"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-[-10%] h-1.5 w-1.5 bg-brand"
      />

      <div className="shell grid gap-12 pt-28 pb-16 sm:pt-32 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-14 lg:pt-36 lg:pb-24">
        <Reveal>
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 tracking-[0.14em] text-steel-300 uppercase">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-brand" />
            <span>{content.hero.location}</span>
            <span aria-hidden="true" className="text-steel-600">
              /
            </span>
            <span>{content.hero.coords}</span>
          </p>

          <h1 className="mt-7 text-[clamp(2.6rem,5.8vw,5rem)] leading-[1.02] font-light tracking-[-0.04em] text-white">
            {content.hero.titleLead}{' '}
            <span className="block font-normal text-brand">{content.hero.titleAccent}</span>
          </h1>

          <p className="mt-7 max-w-[54ch] text-[17px] leading-[1.75] text-steel-300">
            {content.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <WhatsAppButton
              need="default"
              label={content.hero.ctaQuote}
              variant="primary"
              fallbackHref="#kontak"
            />
            <a href="#tentang" className="text-link">
              {content.hero.ctaAbout}
              <ArrowDownRight aria-hidden="true" size={16} />
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line-dark pt-5 font-mono text-[11px] tracking-[0.08em] text-steel-300 uppercase">
            <div className="flex gap-2">
              <dt>Berdiri</dt>
              <dd className="text-white">{company.foundedYear}</dd>
            </div>
            <div className="flex gap-2">
              <dt>Armada</dt>
              <dd className="text-white">{stats.total} kapal</dd>
            </div>
            <div className="flex gap-2">
              <dt>Basis</dt>
              <dd className="text-white">Samarinda</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="photo-frame hero-media relative ml-auto w-full max-w-[540px]">
            <Media
              src={content.hero.mediaSrc}
              alt={content.hero.mediaAlt}
              width={1200}
              height={675}
              priority
              className="overflow-hidden"
              imgClassName="h-[360px] w-full object-cover sm:h-[460px] lg:h-[600px]"
            />
          </div>
          <p className="mt-5 ml-auto max-w-[540px] text-right font-mono text-[10px] leading-relaxed tracking-[0.06em] text-steel-300 uppercase">
            {content.hero.mediaCaption}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
