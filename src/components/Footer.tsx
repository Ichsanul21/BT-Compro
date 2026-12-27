import { company, content, navItems } from '../data/content'
import { whatsappHref } from '../data/whatsapp'

export function Footer() {
  const waDefault = whatsappHref('default')
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark border-t border-line-dark bg-abyss text-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-brand" />
            <span className="text-lg font-semibold tracking-[-0.02em] text-white">{content.brand.name}</span>
          </p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-steel-300">{content.footer.tagline}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="chapter-label text-steel-300">{content.footer.navLabel}</p>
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
          <p className="chapter-label text-steel-300">{content.footer.contactLabel}</p>
          <address className="mt-4 text-sm leading-[1.75] text-steel-300 not-italic">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.district}
            <br />
            {company.address.region} {company.address.postalCode}
          </address>
          <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-steel-300 uppercase">
            {company.coordinates.lat.toFixed(4)}°, {company.coordinates.lng.toFixed(4)}°
          </p>
          {waDefault ? (
            <p className="mt-2">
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

      <div className="border-t border-line-dark">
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
