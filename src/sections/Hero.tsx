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
    <section id="beranda" className="relative overflow-hidden bg-cream text-ink">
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

      <div className="hero-media">
        <Media
          src={content.hero.mediaSrc}
          alt={content.hero.mediaAlt}
          width={1152}
          height={864}
          priority
          srcSet="/images/tug-900.webp 900w, /images/tug.webp 1152w"
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="h-full"
          imgClassName="h-full w-full object-cover"
        />
      </div>

      <div className="shell relative z-10 flex min-h-[620px] flex-col justify-center pt-32 pb-[356px] sm:pt-36 sm:pb-[404px] lg:min-h-[620px] lg:items-start lg:pt-28 lg:pb-32">
        <div className="w-full lg:w-[46%]">
          <Reveal>
            <h1 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-ink">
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
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-3">
              {shortcuts.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex min-h-16 items-center justify-between gap-2 rounded-2xl border border-line bg-cream/90 px-4 py-3 transition-colors hover:bg-lemonade"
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
      </div>

      <Transition seed={11} />
    </section>
  )
}
