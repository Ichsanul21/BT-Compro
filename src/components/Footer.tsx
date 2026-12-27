import { company, content, navItems } from '../data/content'
import { whatsappHref } from '../data/whatsapp'

export function Footer() {
  const waDefault = whatsappHref('default')
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark relative overflow-hidden rounded-t-[2.5rem] bg-navy-950 text-paper shadow-[var(--shadow-card)]">
      <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-brand/15" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[18px] border-paper/5" />
      <div className="shell relative z-10 grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <p className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-[-0.02em]">{content.brand.name}</span>
            <span className="label-mono mt-1.5 text-[11px] text-steel-300">{content.brand.place}</span>
          </p>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-steel-300">{content.footer.tagline}</p>
          <p className="mt-6 text-xs leading-[1.6] text-steel-300">{content.footer.credit}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="label-mono text-steel-300">{content.footer.navLabel}</p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 items-center text-sm text-paper transition-colors hover:text-red-on-dark"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-mono text-steel-300">{content.footer.contactLabel}</p>
          <address className="mt-4 text-sm leading-[1.7] text-paper not-italic">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.district}
            <br />
            {company.address.region} {company.address.postalCode}
          </address>
          {waDefault ? (
            <p className="mt-4">
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-red-on-dark underline-offset-4 hover:underline"
              >
                WhatsApp {content.contact.whatsappDisplay}
              </a>
            </p>
          ) : null}
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-steel-300 sm:flex-row sm:justify-between">
          <p>
            © {year} {company.legalName}
          </p>
          <p>{company.address.region}</p>
        </div>
      </div>
    </footer>
  )
}
