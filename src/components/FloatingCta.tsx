import { useEffect, useState } from 'react'
import { content } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'

export function FloatingCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('beranda')
      const threshold = hero ? hero.offsetHeight - 80 : window.innerHeight * 0.8
      setVisible(window.scrollY > threshold)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      className={`fixed right-4 bottom-4 z-40 max-w-[calc(100vw-2rem)] transition-all duration-300 ease-out sm:right-6 sm:bottom-6 ${
        visible ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppButton
        need="default"
        label={content.steps.cta}
        variant="secondary"
        fallbackHref="#kontak"
        className="shadow-[var(--shadow-strong)]"
      />
    </div>
  )
}
