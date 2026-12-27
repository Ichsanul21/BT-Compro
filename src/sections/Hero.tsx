import { ArrowDown } from 'lucide-react'
import { content } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'
import { Transition } from '../components/Transition'

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-cream text-ink">
      <div className="absolute inset-0">
        <div className="hero-media h-full w-full">
          <Media
            src={content.hero.mediaSrc}
            alt={content.hero.mediaAlt}
            width={1152}
            height={864}
            priority
            srcSet="/images/tug-900.webp 900w, /images/tug.webp 1152w"
            sizes="100vw"
            className="h-full"
            imgClassName="h-full min-h-[640px] w-full object-cover object-center lg:min-h-[720px]"
          />
        </div>
        <span aria-hidden="true" className="hero-overlay absolute inset-0" />
      </div>

      <div className="shell relative z-10 flex min-h-[640px] flex-col justify-center pt-32 pb-44 lg:min-h-[720px] lg:pb-52">
        <Reveal className="max-w-2xl">
          <h1 className="text-[clamp(2.5rem,5.6vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
            {content.hero.titleLead}{' '}
            <span className="block text-brand">{content.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.75] text-ink-soft sm:text-lg">
            {content.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <WhatsAppButton
              need="default"
              label={content.hero.ctaQuote}
              variant="primary"
              fallbackHref="#kontak"
            />
            <a href="#tentang" className="text-link-light">
              {content.hero.ctaStory}
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </Reveal>
      </div>

      <p className="absolute right-5 bottom-32 z-10 hidden rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-ink-soft sm:right-8 sm:block lg:right-12">
        {content.hero.mediaCaption}
      </p>

      <Transition variant="ribbons" layers={['text-rose', 'text-peach', 'text-blush', 'text-white']} />
    </section>
  )
}
