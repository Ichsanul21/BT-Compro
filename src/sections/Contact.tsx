import { company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { Reveal } from '../components/Reveal'

export function Contact() {
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="border-t border-line-dark bg-navy-950 py-20 text-paper md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            tone="dark"
            kicker={content.contact.kicker}
            title={content.contact.title}
            intro={content.contact.intro}
          />

          {hasWhatsapp ? (
            <Reveal delay={80}>
              <p className="label-mono mt-10 text-steel-300">{content.contact.needsLabel}</p>
              <div className="mt-4 flex max-w-xl flex-col gap-3">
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
            </Reveal>
          ) : (
            <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.65] text-steel-300">
              {content.contact.emptyNote}
            </p>
          )}
        </div>

        <Reveal delay={120}>
          <div className="border border-line-dark p-6 md:p-8">
            <p className="label-mono text-red-on-dark">{content.contact.addressLabel}</p>
            <address className="mt-4 text-[17px] leading-[1.7] text-paper not-italic">
              <p className="font-semibold">{company.legalName}</p>
              <p>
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
                  className="mt-2 inline-flex min-h-11 items-center text-xl font-semibold tracking-[-0.02em] text-paper transition-colors hover:text-red-on-dark"
                >
                  {content.contact.whatsappDisplay}
                </a>
              ) : (
                <p className="mt-2 text-sm text-steel-300">{content.contact.emptyNote}</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
