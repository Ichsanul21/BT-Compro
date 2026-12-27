import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { content } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Media } from '../components/Media'
import { Transition } from '../components/Transition'

const shortcuts = [
  { href: '#armada', label: 'Armada', meta: 'Tugboat, tongkang, penumpang' },
  { href: '#layanan', label: 'Layanan', meta: 'Charter dan angkutan curah' },
  { href: '#kontak', label: 'Kontak', meta: 'Kirim kebutuhan charter' },
]

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-x-clip bg-cream text-ink">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="hero-photo-edge" clipPathUnits="objectBoundingBox">
            <path d="M0.16,0 C0.1,0.05 0.18,0.1 0.13,0.17 C0.08,0.24 0.2,0.3 0.14,0.38 C0.09,0.45 0.21,0.52 0.15,0.6 C0.1,0.67 0.22,0.74 0.15,0.81 C0.1,0.87 0.2,0.93 0.14,1 L1,1 L1,0 Z" />
          </clipPath>
          <clipPath id="hero-photo-edge-mobile" clipPathUnits="objectBoundingBox">
            <path d="M0,0.12 C0.08,0.05 0.17,0.16 0.27,0.1 C0.37,0.04 0.47,0.15 0.57,0.09 C0.67,0.03 0.77,0.14 0.87,0.09 C0.93,0.06 0.97,0.09 1,0.11 L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto w-full max-w-[1312px] px-4 pt-3 sm:pt-4">
        <div className="relative min-h-[640px] overflow-hidden rounded-[1.75rem] border border-line bg-cream shadow-[var(--shadow-soft)] sm:rounded-[2.25rem] lg:min-h-[660px]">
          <div className="hero-media">
            <Media
              src={content.hero.mediaSrc}
              alt={content.hero.mediaAlt}
              width={1152}
              height={864}
              priority
              srcSet="/images/tug-900.webp 900w, /images/tug.webp 1152w"
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="h-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 flex flex-col px-6 pt-32 pb-[356px] sm:px-10 sm:pt-36 sm:pb-[404px] lg:min-h-[660px] lg:w-[50%] lg:justify-center lg:px-12 lg:pt-24 lg:pb-36 xl:px-14">
            <Reveal>
              <h1 className="text-[clamp(2.2rem,3.4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance text-ink">
                {content.hero.titleLead}{' '}
                <span className="block text-punchy">{content.hero.titleAccent}</span>
              </h1>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.7] text-ink-soft sm:text-[17px]">
                {content.hero.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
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

            <Reveal delay={140}>
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-3 lg:mt-9">
                {shortcuts.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group flex min-h-16 items-center justify-between gap-2 rounded-2xl border border-line bg-cream px-4 py-3 transition-colors hover:bg-lemonade"
                    >
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold text-ink">{item.label}</span>
                        <span className="mt-0.5 text-[11px] leading-snug text-ink-soft">{item.meta}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        className="shrink-0 text-punchy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Transition
            variant="ribbons"
            layers={['text-punchy', 'text-cherry', 'text-cherry-dark', 'text-cream']}
          />
        </div>
      </div>
    </section>
  )
}
