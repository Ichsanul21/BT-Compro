import { content } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'

export function Hero() {
  return (
    <section id="beranda" className="pt-10 pb-16 sm:pt-14 md:pb-24">
      <div className="shell">
        <Reveal>
          <p className="label-mono text-brand-strong">{content.hero.kicker}</p>
          <h1 className="mt-4 text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-navy-900">
            {content.hero.titleLead}
            <br />
            <span className="text-brand">{content.hero.titleAccent}</span>
          </h1>
          <span className="rule-red mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.65] text-steel-600 sm:text-lg">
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
            </a>
          </div>
        </Reveal>
      </div>

      <div className="shell mt-10 md:mt-14">
        <div className="hero-media">
          <Media
            src={content.hero.mediaSrc}
            alt={content.hero.mediaAlt}
            width={1200}
            height={675}
            priority
            caption={content.hero.mediaCaption}
            imgClassName="max-h-[560px] object-cover"
          />
        </div>
      </div>
    </section>
  )
}
