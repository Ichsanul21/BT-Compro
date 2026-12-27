import { ArrowUpRight } from 'lucide-react'
import { company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { Wave } from '../components/Wave'

export function Contact() {
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="on-red relative overflow-hidden bg-brand-strong py-20 text-white md:py-28">
      <Wave fill="text-white" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-navy"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-20 h-56 w-56 rounded-full border-[24px] border-white/10"
      />

      <div className="shell relative z-10 grid gap-12 pt-4 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.7rem)] leading-[0.92] font-bold tracking-[0.005em] uppercase">
            {content.contact.title}
            <span className="block text-brand-soft">{content.contact.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.7] text-white">
            {content.contact.intro}
          </p>

          {hasWhatsapp ? (
            <div className="mt-8 max-w-xl">
              <p className="label-mono tracking-[0.12em] text-brand-soft uppercase">
                {content.contact.needsLabel}
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {needOptions.map((option) => {
                  const href = whatsappHref(option.key)
                  if (!href) return null
                  return (
                    <a
                      key={option.key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-14 items-center justify-between gap-4 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      <span>{option.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-brand-strong transition-colors group-hover:text-red-on-dark"
                      />
                    </a>
                  )
                })}
              </div>
            </div>
          ) : (
            <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.7] text-white">
              {content.contact.emptyNote}
            </p>
          )}
        </div>

        <div className="relative z-10 lg:pt-3">
          <p className="label-mono tracking-[0.12em] text-brand-soft uppercase">
            {content.contact.addressLabel}
          </p>
          <address className="mt-4 text-[17px] leading-[1.8] text-white not-italic">
            <p className="font-semibold">{company.legalName}</p>
            <p className="mt-1 text-white/90">
              {address.street}
              <br />
              {address.district}
              <br />
              {address.region} {address.postalCode}
              <br />
              {address.country}
            </p>
          </address>

          <div className="mt-8 border-t border-white/25 pt-6">
            <p className="label-mono tracking-[0.12em] text-brand-soft uppercase">
              {content.contact.whatsappLabel}
            </p>
            {waDefault ? (
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold tracking-[0.02em] text-white uppercase transition-colors hover:text-navy-deep"
              >
                {content.contact.whatsappDisplay}
              </a>
            ) : (
              <p className="mt-2 text-sm text-white/90">{content.contact.emptyNote}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
