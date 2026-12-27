import { MessageCircle } from 'lucide-react'
import { whatsappHref, type NeedKey } from '../data/whatsapp'

type Variant = 'primary' | 'secondary' | 'inverse' | 'light'

type WhatsAppButtonProps = {
  need?: NeedKey
  label: string
  variant?: Variant
  fallbackHref?: string
  className?: string
}

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  inverse: 'btn-inverse',
  light: 'btn-light',
}

export function WhatsAppButton({
  need = 'default',
  label,
  variant = 'primary',
  fallbackHref,
  className = '',
}: WhatsAppButtonProps) {
  const href = whatsappHref(need)

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${variantClass[variant]} ${className}`.trim()}
      >
        <MessageCircle aria-hidden="true" size={18} strokeWidth={2} />
        {label}
      </a>
    )
  }

  if (fallbackHref) {
    return (
      <a href={fallbackHref} className={`${variantClass[variant]} ${className}`.trim()}>
        {label}
      </a>
    )
  }

  return null
}
