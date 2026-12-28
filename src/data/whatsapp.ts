export type NeedKey = 'default' | 'charter-tug' | 'charter-barge' | 'bulk' | 'passenger' | 'shipyard'

// Nomor resmi dari pemilik proyek, tercatat di docs/CONTENT.md.
export const whatsappNumber: string | null = '6281258070694'

export const templates: Record<NeedKey, string> = {
  default:
    'Halo PT Bunga Teratai, saya ingin berdiskusi mengenai kebutuhan charter kapal. Apakah bisa dibantu?',
  'charter-barge':
    'Halo PT Bunga Teratai, saya ingin menanyakan ketersediaan tongkang untuk pengiriman kami.',
  'charter-tug':
    'Halo PT Bunga Teratai, saya ingin menanyakan ketersediaan tugboat untuk kebutuhan operasional kami.',
  bulk: 'Halo PT Bunga Teratai, saya ingin berdiskusi mengenai pengangkutan batu bara atau kargo curah.',
  passenger:
    'Halo PT Bunga Teratai, saya ingin menanyakan informasi kapal penumpang rute Samarinda ke Parepare.',
  shipyard: 'Halo PT Bunga Teratai, saya ingin menanyakan layanan galangan dan perbaikan kapal.',
}

export const needOptions: readonly { key: Exclude<NeedKey, 'default'>; label: string }[] = [
  { key: 'charter-barge', label: 'Charter tongkang' },
  { key: 'charter-tug', label: 'Charter tugboat' },
  { key: 'bulk', label: 'Angkutan batu bara dan kargo curah' },
  { key: 'passenger', label: 'Kapal penumpang' },
  { key: 'shipyard', label: 'Galangan kapal' },
]

export function waLink(number: string, message: string): string {
  if (!/^\d{8,15}$/.test(number)) {
    throw new Error('Nomor WhatsApp harus berupa 8 sampai 15 digit angka.')
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function whatsappHref(key: NeedKey): string | null {
  if (!whatsappNumber) return null
  return waLink(whatsappNumber, templates[key])
}
