import { ArrowUpRight } from 'lucide-react'
import { chapters, company, content } from '../data/content'
import { needOptions, whatsappHref } from '../data/whatsapp'
import { SectionHeading } from '../components/SectionHeading'
import { ChapterLabel } from '../components/ChapterLabel'

export function Contact() {
  const waDefault = whatsappHref('default')
  const hasWhatsapp = Boolean(waDefault)
  const address = company.address

  return (
    <section id="kontak" className="on-dark relative overflow-hidden bg-abyss pt-20 pb-16 text-white md:pt-28 md:pb-20">
      <div className="shell grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <ChapterLabel number={chapters.contact.number} label={chapters.contact.label} tone="dark" />
          </div>
        </div>

        <div>
          <SectionHeading
            tone="dark"
            title={content.contact.title}
            titleAccent={content.contact.titleAccent}
            intro={content.contact.intro}
          />

          <div className="mt-11 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {hasWhatsapp ? (
              <div>
                <p className="chapter-label text-steel-300">{content.contact.needsLabel}</p>
                <ul className="mt-4 border-t border-line-dark">
                  {needOptions.map((option) => {
                    const href = whatsappHref(option.key)
                    if (!href) return null
                    return (
                      <li key={option.key} className="border-b border-line-dark">
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-14 items-center justify-between gap-4 py-4 text-[17px] font-light text-white transition-colors hover:text-brand"
                        >
                          <span>{option.label}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            size={18}
                            className="shrink-0 text-steel-300 transition-colors group-hover:text-brand"
                          />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : (
              <p className="max-w-[52ch] text-[15px] leading-[1.7] text-steel-300">
                {content.contact.emptyNote}
              </p>
            )}

            <div>
              <p className="chapter-label text-steel-300">{content.contact.addressLabel}</p>
              <address className="mt-4 text-[15px] leading-[1.8] text-steel-300 not-italic">
                <p className="text-base font-medium text-white">{company.legalName}</p>
                <p className="mt-1">
                  {address.street}
                  <br />
                  {address.district}
                  <br />
                  {address.region} {address.postalCode}
                  <br />
                  {address.country}
                </p>
              </address>

              <div className="mt-8 border-t border-line-dark pt-5">
                <p className="chapter-label text-steel-300">{content.contact.whatsappLabel}</p>
                {waDefault ? (
                  <a
                    href={waDefault}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center text-xl font-light tracking-[-0.02em] text-white transition-colors hover:text-red-on-dark"
                  >
                    {content.contact.whatsappDisplay}
                  </a>
                ) : (
                  <p className="mt-2 text-sm text-steel-300">{content.contact.emptyNote}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
