import { company, content, navItems } from '../data/content'
import { whatsappHref } from '../data/whatsapp'
import { Wave } from './Wave'

export function Footer() {
  const waDefault = whatsappHref('default')
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark relative overflow-hidden bg-navy-deep text-white">
      <Wave fill="text-brand-strong" />

      <div className="shell relative z-10 grid gap-10 pt-28 pb-12 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-2">
            <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true" className="shrink-0">
              <path
                d="M2 13 C6 3 10 3 14 10 C17 15 21 16 25 9 C28 4 31 5 32 8"
                fill="none"
                stroke="#f40001"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-2xl leading-none font-extrabold tracking-[0.03em] text-white uppercase">
              {content.brand.name}
            </span>
          </p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-steel-300">{content.footer.tagline}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="label-mono tracking-[0.12em] text-red-on-dark uppercase">{content.footer.navLabel}</p>
          <ul className="mt-4 flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 items-center text-sm text-steel-300 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-mono tracking-[0.12em] text-red-on-dark uppercase">{content.footer.contactLabel}</p>
          <address className="mt-4 text-sm leading-[1.75] text-steel-300 not-italic">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.district}
            <br />
            {company.address.region} {company.address.postalCode}
          </address>
          {waDefault ? (
            <p className="mt-3">
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-white transition-colors hover:text-red-on-dark"
              >
                WhatsApp {content.contact.whatsappDisplay}
              </a>
            </p>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 border-t border-line-dark">
        <div className="shell flex flex-col gap-2 py-5 font-mono text-[10px] tracking-[0.08em] text-steel-300 uppercase sm:flex-row sm:justify-between">
          <p>
            © {year} {company.legalName}
          </p>
          <p>{content.footer.credit}</p>
        </div>
      </div>
    </footer>
  )
}
