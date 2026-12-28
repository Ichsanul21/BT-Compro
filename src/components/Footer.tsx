import { company, content, navItems } from '../data/content'
import { whatsappHref } from '../data/whatsapp'

export function Footer() {
  const waDefault = whatsappHref('default')
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-cream text-ink">
      <div className="shell grid gap-10 pt-12 pb-10 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true" className="shrink-0">
              <path
                d="M2 13 C6 3 10 3 14 10 C17 15 21 16 25 9 C28 4 31 5 32 8"
                fill="none"
                stroke="#9a0002"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-lg leading-none font-bold tracking-[-0.02em] text-ink">
              {content.brand.name}
            </span>
          </p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-ink-soft">{content.footer.tagline}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="label-mono tracking-[0.1em] text-ink uppercase">{content.footer.navLabel}</p>
          <ul className="mt-3 flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 items-center text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-mono tracking-[0.1em] text-ink uppercase">{content.footer.contactLabel}</p>
          <address className="mt-3 text-sm leading-[1.75] text-ink-soft not-italic">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.district}
            <br />
            {company.address.region} {company.address.postalCode}
          </address>
          <div className="mt-2 flex flex-col items-start">
            <a
              href={company.phoneHref}
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-punchy"
            >
              Telepon {company.phone}
            </a>
            <a
              href={`mailto:${company.emails[0]}`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-punchy"
            >
              {company.emails[0]}
            </a>
            {waDefault ? (
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:underline"
              >
                WhatsApp {content.contact.whatsappDisplay}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell py-6 text-xs leading-relaxed text-ink-soft">
          <p className="label-mono tracking-[0.1em] text-ink uppercase">{content.footer.legalLabel}</p>
          <p className="mt-2">
            NIB {company.legal.nib} · SIUPAL {company.legal.siupal} · NPWP {company.legal.npwp}
          </p>
          <p className="mt-1">
            KBLI:{' '}
            {company.legal.kbli.map((item, index) => (
              <span key={item.code}>
                {index > 0 ? '; ' : ''}
                {item.code} {item.label}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-5 font-mono text-[10px] tracking-[0.06em] text-ink-soft uppercase sm:flex-row sm:justify-between">
          <p>
            © {year} {company.legalName}
          </p>
          <p>{content.footer.credit}</p>
        </div>
      </div>
    </footer>
  )
}
