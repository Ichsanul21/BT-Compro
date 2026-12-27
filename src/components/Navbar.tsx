import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content, navItems } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? '' : 'border-b border-line bg-white'
      }`}
    >
      <div
        data-navbar
        className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
          scrolled
            ? 'mt-3 h-16 w-[calc(100%-2rem)] max-w-[1040px] rounded-full border border-line bg-white px-3 shadow-[0_18px_44px_-24px_rgba(7,16,31,0.45)] sm:px-4'
            : 'h-16 w-full max-w-[1280px] px-5 sm:h-20 sm:px-8 lg:px-12'
        }`}
      >
        <a
          href="#beranda"
          className="flex min-h-11 shrink-0 items-center gap-2.5"
          aria-label="PT Bunga Teratai, kembali ke beranda"
        >
          <img
            src="/icon-512.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-[12px] sm:h-10 sm:w-10"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[16px] font-extrabold tracking-[-0.03em] text-navy-900 sm:text-[17px]">
              {content.brand.name}
            </span>
            <span className="label-mono mt-1 text-[10px] text-steel-600">{content.brand.place}</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppButton
            label={content.nav.cta}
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

      <div
        id="mobile-menu"
        hidden={!open}
        className={
          scrolled
            ? 'absolute top-full right-4 left-4 mx-auto mt-2 max-w-[1040px] rounded-3xl border border-line bg-white p-3 shadow-[0_24px_50px_-28px_rgba(7,16,31,0.5)] lg:hidden'
            : 'border-t border-line bg-white lg:hidden'
        }
      >
        <nav aria-label="Navigasi seluler" className={scrolled ? '' : 'shell py-3'}>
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
