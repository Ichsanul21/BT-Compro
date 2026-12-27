import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content, navItems } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
  const linkColor = scrolled ? 'text-navy hover:text-brand-strong' : 'text-white hover:text-red-on-dark'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        data-navbar
        className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
          scrolled
            ? 'mt-3 h-16 w-[calc(100%-2rem)] max-w-[1180px] rounded-full bg-white px-4 shadow-[var(--shadow-float)] sm:px-6'
            : 'h-16 w-full max-w-[1320px] px-5 sm:h-20 sm:px-8 lg:px-12'
        }`}
      >
        <a href="#beranda" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Bunga Teratai, kembali ke beranda">
          <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true" className="shrink-0">
            <path
              d="M2 13 C6 3 10 3 14 10 C17 15 21 16 25 9 C28 4 31 5 32 8"
              fill="none"
              stroke="#f40001"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-[23px] leading-none font-extrabold tracking-[0.03em] uppercase ${
                scrolled ? 'text-navy' : 'text-white'
              }`}
            >
              {content.brand.name}
            </span>
            <span
              className={`mt-0.5 hidden font-mono text-[9px] tracking-[0.16em] uppercase sm:block ${
                scrolled ? 'text-steel-600' : 'text-white/75'
              }`}
            >
              Samarinda · Pelayaran
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={`nav-link ${linkColor}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppButton
            label={content.nav.cta}
            variant="primary"
            fallbackHref="#kontak"
            className="hidden min-h-11 px-5 text-[13px] lg:inline-flex"
          />
          <button
            ref={buttonRef}
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((value) => !value)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolled ? 'border-navy/25 text-navy' : 'border-white/45 text-white'
            }`}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute top-full right-4 left-4 mx-auto mt-2 max-w-[1180px] rounded-[1.75rem] bg-white p-3 shadow-[var(--shadow-float)] lg:hidden"
      >
        <nav aria-label="Navigasi seluler" className="px-1 py-1">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-full px-4 font-display text-xl font-semibold tracking-[0.04em] text-navy uppercase transition-colors hover:bg-brand-soft hover:text-brand-strong"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <WhatsAppButton
              label={content.nav.cta}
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
