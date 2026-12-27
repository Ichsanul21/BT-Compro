import { company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function Contact() {
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="relative py-5 md:py-6">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white px-5 py-12 shadow-[var(--shadow-card)] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <span aria-hidden="true" className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-brand sm:h-96 sm:w-96" />
          <span aria-hidden="true" className="absolute -top-20 -left-20 h-56 w-56 rounded-full bg-brand-soft" />

          <div className="relative z-10">
            <SectionHeading
              kicker={content.contact.kicker}
              title={content.contact.title}
              titleAccent={content.contact.titleAccent}
              intro={content.contact.intro}
              ghost={content.contact.ghost}
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
              {hasWhatsapp ? (
                <div className="on-dark relative overflow-hidden rounded-[2.5rem] bg-navy-950 p-6 text-paper shadow-[var(--shadow-card)] sm:p-9 md:rounded-[3.5rem] md:px-10 md:py-11">
                  <span aria-hidden="true" className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-brand/25" />
                  <div className="relative z-10">
                    <p className="label-mono text-red-on-dark">{content.contact.needsLabel}</p>
                    <div className="mt-4 flex flex-col gap-2.5">
                      {needOptions.map((option) => (
                        <WhatsAppButton
                          key={option.key}
                          need={option.key}
                          label={option.label}
                          variant="inverse"
                          className="w-full"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="max-w-[52ch] text-[15px] leading-[1.65] text-steel-600">
                  {content.contact.emptyNote}
                </p>
              )}

              <div className="self-start rounded-[2.5rem] border border-line bg-paper p-6 sm:p-8">
                <p className="label-mono text-brand-strong">{content.contact.addressLabel}</p>
                <address className="mt-4 text-[17px] leading-[1.7] text-navy-900 not-italic">
                  <p className="font-bold">{company.legalName}</p>
                  <p className="mt-1 text-steel-600">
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
                  <p className="label-mono text-steel-600">{content.contact.whatsappLabel}</p>
                  {waDefault ? (
                    <a
                      href={waDefault}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center text-lg font-extrabold tracking-[-0.02em] text-brand-strong transition-colors hover:text-brand-dark sm:text-xl"
                    >
                      {content.contact.whatsappDisplay}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-steel-600">{content.contact.emptyNote}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
