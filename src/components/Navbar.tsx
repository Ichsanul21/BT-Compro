import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content, navItems } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <a
          href="#beranda"
          className="flex min-h-11 items-center gap-2.5"
          aria-label="PT Bunga Teratai, kembali ke beranda"
        >
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-brand" />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-extrabold tracking-[-0.03em] text-navy-900">
              {content.brand.name}
            </span>
            <span className="label-mono mt-1 text-[10px] text-steel-600">{content.brand.place}</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            label={content.hero.ctaQuote}
            variant="primary"
            fallbackHref="#kontak"
            className="hidden min-h-11 px-5 lg:inline-flex"
          />
          <button
            ref={buttonRef}
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-900 text-navy-900 lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <nav aria-label="Navigasi seluler" className="shell py-3">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold text-navy-900 transition-colors hover:bg-brand-soft hover:text-brand-strong"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <WhatsAppButton
              label={content.hero.ctaQuote}
              variant="primary"
              fallbackHref="#kontak"
              className="w-full"
            />
          </div>
        </nav>
      </div>
    </header>
  )
}
