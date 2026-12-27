import { useState } from 'react'
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react'
import { company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { Transition } from '../components/Transition'

export function Contact() {
  const [topicsOpen, setTopicsOpen] = useState(false)
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="relative overflow-x-clip bg-cream text-cherry">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-lemonade/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-20 h-56 w-56 rounded-full border-[24px] border-cherry/10"
      />

      <div className="shell relative z-10 grid gap-12 pt-20 pb-40 md:pt-24 md:pb-48 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-cherry">
            {content.contact.title}
            <span className="block text-punchy">{content.contact.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.7] text-cherry/75">
            {content.contact.intro}
          </p>

          {hasWhatsapp ? (
            <div className="mt-8 max-w-xl">
              <button
                type="button"
                data-topics-toggle
                aria-expanded={topicsOpen}
                aria-controls="topic-panel"
                onClick={() => setTopicsOpen((open) => !open)}
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-cherry px-6 py-3 text-left text-[15px] font-semibold text-cream transition-colors hover:bg-cherry-dark focus-visible:outline-offset-4"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle aria-hidden="true" size={18} strokeWidth={2} className="text-lemonade" />
                  {content.contact.needsLabel}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className={`shrink-0 text-lemonade transition-transform duration-300 ${
                    topicsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div id="topic-panel" hidden={!topicsOpen} className="accordion-panel mt-2.5 flex flex-col gap-2.5">
                {needOptions.map((option) => {
                  const href = whatsappHref(option.key)
                  if (!href) return null
                  return (
                    <a
                      key={option.key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-14 items-center justify-between gap-4 rounded-full border border-line bg-cream px-6 py-3 text-[15px] font-semibold text-cherry transition-colors hover:bg-lemonade"
                    >
                      <span>{option.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-punchy transition-colors group-hover:text-cherry"
                      />
                    </a>
                  )
                })}
              </div>
            </div>
          ) : (
            <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.7] text-cherry/75">
              {content.contact.emptyNote}
            </p>
          )}
        </div>

        <div className="relative z-10 lg:pt-3">
          <p className="label-mono tracking-[0.1em] text-cherry/80 uppercase">
            {content.contact.addressLabel}
          </p>
          <address className="mt-4 text-[17px] leading-[1.8] text-cherry not-italic">
            <p className="font-semibold">{company.legalName}</p>
            <p className="mt-1 text-cherry/75">
              {address.street}
              <br />
              {address.district}
              <br />
              {address.region} {address.postalCode}
              <br />
              {address.country}
            </p>
          </address>

          <div className="mt-8 border-t border-line pt-6">
            <p className="label-mono tracking-[0.1em] text-cherry/80 uppercase">
              {content.contact.whatsappLabel}
            </p>
            {waDefault ? (
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-[clamp(1.6rem,3.4vw,2.4rem)] leading-tight font-semibold tracking-[-0.03em] text-punchy transition-colors hover:text-cherry"
              >
                {content.contact.whatsappDisplay}
              </a>
            ) : (
              <p className="mt-2 text-sm text-cherry/75">{content.contact.emptyNote}</p>
            )}
          </div>
        </div>
      </div>

      <Transition variant="sweep" layers={['text-punchy', 'text-cream']} />
    </section>
  )
}
