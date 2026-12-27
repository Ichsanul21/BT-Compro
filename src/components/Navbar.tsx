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
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <a
          href="#beranda"
          className="flex min-h-11 flex-col justify-center leading-none"
          aria-label="PT Bunga Teratai, kembali ke beranda"
        >
          <span className="text-[17px] font-bold tracking-[-0.02em] text-navy-900">{content.brand.name}</span>
          <span className="label-mono mt-1 text-[11px] text-steel-600">{content.brand.place}</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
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
            className="inline-flex h-11 w-11 items-center justify-center border border-navy-900 text-navy-900 lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <nav aria-label="Navigasi seluler" className="shell py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className="flex min-h-12 items-center border-b border-line text-base font-medium text-navy-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-5">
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
