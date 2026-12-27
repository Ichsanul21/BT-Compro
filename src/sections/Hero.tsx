import { ArrowDown } from 'lucide-react'
import { content } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-navy-deep text-white">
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
            imgClassName="h-full min-h-[660px] w-full object-cover object-center lg:min-h-[740px]"
          />
        </div>
        <span aria-hidden="true" className="hero-overlay absolute inset-0" />
      </div>

      <div className="shell relative z-10 flex min-h-[660px] flex-col justify-center pt-32 pb-24 lg:min-h-[740px] lg:pb-28">
        <Reveal className="max-w-3xl">
          <h1 className="font-display text-[clamp(3rem,7.2vw,6.4rem)] leading-[0.88] font-bold tracking-[0.005em] uppercase">
            {content.hero.titleLead}{' '}
            <span className="block text-brand">{content.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.75] text-white/90 sm:text-lg">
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

      <p className="absolute right-5 bottom-5 z-10 hidden font-mono text-[10px] tracking-[0.05em] text-white/70 sm:block sm:right-8 lg:right-12">
        {content.hero.mediaCaption}
      </p>
    </section>
  )
}
