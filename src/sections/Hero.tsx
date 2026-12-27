import { ChevronRight } from 'lucide-react'
import { content } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'

export function Hero() {
  return (
    <section id="beranda" className="relative pt-6 sm:pt-8">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-950" style={{ boxShadow: 'var(--shadow-card)' }}>
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[680px]">
              <Media
                src={content.hero.mediaSrc}
                alt={content.hero.mediaAlt}
                width={1200}
                height={675}
                priority
                className="hero-media absolute inset-0"
                imgClassName="absolute inset-0 h-full w-full object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-navy-950/15" />
              <p className="absolute bottom-4 left-4 right-4 z-10 w-fit max-w-[calc(100%-2rem)] rounded-full bg-navy-950/80 px-3.5 py-1.5 text-[11px] leading-snug text-paper">
                {content.hero.mediaCaption}
              </p>
            </div>

            <div className="relative flex flex-col justify-center overflow-hidden rounded-t-[2.5rem] bg-paper px-6 py-12 text-navy-900 sm:px-10 sm:py-14 lg:rounded-l-[3.5rem] lg:rounded-tr-none lg:px-14 lg:py-20">
              <span aria-hidden="true" className="absolute -top-16 -right-16 hidden h-56 w-56 rounded-full bg-brand sm:block" />
              <span aria-hidden="true" className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-brand-soft" />

              <Reveal className="relative z-10">
                <p className="label-mono inline-flex items-center gap-2 text-brand-strong">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
                  {content.hero.kicker}
                </p>
                <h1 className="mt-5 text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[0.93] font-extrabold tracking-[-0.04em] text-navy-900 uppercase">
                  {content.hero.titleLead}
                  <span className="block text-brand">{content.hero.titleAccent}</span>
                </h1>
                <span className="rule-red mt-6" aria-hidden="true" />
                <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.65] text-steel-600">
                  {content.hero.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <WhatsAppButton
                    need="default"
                    label={content.hero.ctaQuote}
                    variant="primary"
                    fallbackHref="#kontak"
                  />
                  <a href="#armada" className="btn-secondary">
                    {content.hero.ctaFleet}
                    <span className="arrow-dot h-6 w-6" aria-hidden="true">
                      <ChevronRight size={14} strokeWidth={2.5} />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
