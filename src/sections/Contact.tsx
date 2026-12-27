import { company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function Contact() {
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="relative overflow-hidden bg-brand-strong py-20 text-white md:py-28">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 h-96 w-96 rounded-full border-[28px] border-navy-950/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full bg-navy-950"
      />

      <div className="shell relative z-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            tone="red"
            title={content.contact.title}
            titleAccent={content.contact.titleAccent}
            intro={content.contact.intro}
          />

          {hasWhatsapp ? (
            <div className="mt-9">
              <p className="label-mono text-brand-soft">{content.contact.needsLabel}</p>
              <div className="mt-4 flex max-w-lg flex-col gap-2.5">
                {needOptions.map((option) => (
                  <WhatsAppButton
                    key={option.key}
                    need={option.key}
                    label={option.label}
                    variant="light"
                    className="w-full sm:justify-start"
                  />
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.65] text-white">
              {content.contact.emptyNote}
            </p>
          )}
        </div>

        <div
          className="on-dark rounded-[2rem] bg-navy-950 p-7 text-white sm:p-8"
          style={{ boxShadow: 'var(--shadow-panel)' }}
        >
          <p className="label-mono text-red-on-dark">{content.contact.addressLabel}</p>
          <address className="mt-4 text-[17px] leading-[1.7] text-white not-italic">
            <p className="font-bold">{company.legalName}</p>
            <p className="mt-1 text-steel-300">
              {address.street}
              <br />
              {address.district}
              <br />
              {address.region} {address.postalCode}
              <br />
              {address.country}
            </p>
          </address>

          <div className="mt-8 border-t border-line-dark pt-6">
            <p className="label-mono text-steel-300">{content.contact.whatsappLabel}</p>
            {waDefault ? (
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-lg font-extrabold tracking-[-0.02em] text-white transition-colors hover:text-red-on-dark sm:text-xl"
              >
                {content.contact.whatsappDisplay}
              </a>
            ) : (
              <p className="mt-2 text-sm text-steel-300">{content.contact.emptyNote}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
