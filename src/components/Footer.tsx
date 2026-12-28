import { company, content, navItems } from '../data/content'
import { whatsappHref } from '../data/whatsapp'

export function Footer() {
  const waDefault = whatsappHref('default')
  const year = new Date().getFullYear()
  const address = company.address
  const branch = company.branch

  return (
    <footer className="relative overflow-hidden bg-cream text-ink">
      <div className="shell grid gap-10 pt-12 pb-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <img
              src="/logo-mark.png"
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="text-lg leading-none font-bold tracking-[-0.02em] text-ink">
              {content.brand.name}
            </span>
          </p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-ink-soft">{content.footer.tagline}</p>
          <div className="mt-3 flex flex-col items-start">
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
          <p className="label-mono tracking-[0.1em] text-ink uppercase">{content.contact.addressLabel}</p>
          <address className="mt-3 text-sm leading-[1.75] text-ink-soft not-italic">
            <p className="font-semibold text-ink">{company.legalName}</p>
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
          <a
            href={company.phoneHref}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-punchy"
          >
            Telepon {company.phone}
          </a>
        </div>

        <div>
          <p className="label-mono tracking-[0.1em] text-ink uppercase">{content.contact.branchLabel}</p>
          <address className="mt-3 text-sm leading-[1.75] text-ink-soft not-italic">
            <p className="font-semibold text-ink">{company.legalName}</p>
            <p className="mt-1">
              {branch.street}
              <br />
              {branch.district}
              <br />
              {branch.region}
              <br />
              {branch.country}
            </p>
          </address>
          <a
            href={company.branchPhoneHref}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-punchy"
          >
            Telepon {company.branchPhone}
          </a>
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
