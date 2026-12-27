import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content, navItems } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0
      if (progressRef.current) progressRef.current.style.width = `${pct}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line-dark bg-abyss' : 'bg-transparent'
      }`}
    >
      <div
        data-navbar
        className={`shell flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
          scrolled ? 'h-14' : 'h-[76px]'
        }`}
      >
        <a href="#beranda" className="flex min-h-11 items-center gap-3" aria-label="Bunga Teratai, kembali ke beranda">
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-brand" />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">{content.brand.name}</span>
            <span className="label-mono mt-1.5 text-[9px] tracking-[0.2em] text-steel-300 uppercase">
              Samarinda · Sejak 1994
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
            className="inline-flex h-11 w-11 items-center justify-center border border-white/35 text-white lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line-dark bg-abyss lg:hidden">
        <nav aria-label="Navigasi seluler" className="shell py-3">
          <ul className="flex flex-col">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className="flex min-h-14 items-center justify-between border-b border-line-dark text-lg font-light text-white transition-colors hover:text-brand"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-steel-300">0{index + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-5">
            <WhatsAppButton
              label={content.nav.cta}
              variant="primary"
              fallbackHref="#kontak"
              className="w-full"
            />
          </div>
        </nav>
      </div>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-transparent">
        <span ref={progressRef} data-nav-progress className="block h-px w-0 bg-brand" style={{ width: '0%' }} />
      </span>
    </header>
  )
}
