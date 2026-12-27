import { fleet, getFleetStats } from './fleet.ts'

const stats = getFleetStats(fleet)

export const company = {
  legalName: 'PT Bunga Teratai',
  shortName: 'Bunga Teratai',
  locationLabel: 'Samarinda',
  foundedYear: 1994,
  address: {
    street: 'Jl. Mulawarman No. 023',
    district: 'Kel. Pelabuhan, Kec. Samarinda Kota',
    region: 'Samarinda, Kalimantan Timur',
    postalCode: '75242',
    country: 'Indonesia',
  },
  coordinates: { lat: -0.5028313, lng: 117.1524454 },
  shipyard: {
    name: 'PT Syukur Bersaudara',
    url: 'https://syukurbersaudara.id/',
    label: 'Galangan kapal grup',
    description: 'Galangan kapal dan reparasi di Samarinda.',
  },
} as const

export interface NavItem {
  id: string
  label: string
}

export const navItems: readonly NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'armada', label: 'Armada' },
  { id: 'rute', label: 'Rute' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kontak', label: 'Kontak' },
]

export interface ServiceItem {
  id: string
  title: string
  body: string
  link?: { label: string; href: string }
}

export const services: readonly ServiceItem[] = [
  {
    id: 'charter',
    title: 'Charter tongkang dan tugboat',
    body: 'Tongkang dan tugboat dapat dicharter sebagai satu paket untuk pengiriman laut maupun sungai. Seluruh unit adalah milik perusahaan.',
  },
  {
    id: 'bulk',
    title: 'Angkutan batu bara dan curah',
    body: 'Mengangkut batu bara dan muatan curah dari Sungai Mahakam ke pelabuhan tujuan. Rute dan jadwal dibahas per pengiriman.',
  },
  {
    id: 'passenger',
    title: 'Kapal penumpang rute Samarinda dan Parepare',
    body: 'KM Prince Soya melayani rute Samarinda ke Parepare. Kapal Ro-Ro ini panjangnya sekitar 97 meter dengan lebar 14 meter.',
  },
  {
    id: 'shipyard',
    title: 'Galangan kapal dan reparasi',
    body: 'Perawatan dan perbaikan kapal ditangani PT Syukur Bersaudara, galangan kapal di grup yang sama.',
    link: { label: 'Lihat PT Syukur Bersaudara', href: company.shipyard.url },
  },
]

export interface HistoryItem {
  period: string
  title: string
  body: string
}

export const history: readonly HistoryItem[] = [
  {
    period: '1994',
    title: 'PT Bunga Teratai didirikan',
    body: 'Didirikan di Samarinda untuk melayani transportasi laut penumpang dan barang.',
  },
]

export const regions: readonly string[] = [
  'Samarinda',
  'Muara Berau',
  'Banjarmasin',
  'Bontang',
  'Kendari',
  'Majene',
  'Parepare',
  'Senipah',
  'Semarang',
]

export interface CharterStep {
  number: string
  title: string
  body: string
}

export const charterSteps: readonly CharterStep[] = [
  {
    number: '01',
    title: 'Kirim kebutuhan',
    body: 'Sampaikan jenis muatan, rute, dan perkiraan jadwal lewat WhatsApp.',
  },
  {
    number: '02',
    title: 'Penawaran',
    body: 'Kebutuhan armada dihitung, lalu penawaran dikirim secara tertulis.',
  },
  {
    number: '03',
    title: 'Kontrak',
    body: 'Ketentuan charter, jadwal, dan biaya dituangkan dalam kontrak.',
  },
  {
    number: '04',
    title: 'Operasi',
    body: 'Armada berangkat sesuai jadwal yang sudah disepakati.',
  },
]

export const clients: readonly string[] = [
  'PT Ancara Logistics Indonesia',
  'PT Dekonaba Laju Bersama',
  'PT Bumi Laut Shipping Service',
  'PT Maritim Sanjaya Berkah',
  'PT Krakatau Samudera Solusi',
]

export const content = {
  brand: {
    name: 'Bunga Teratai',
    place: 'Samarinda',
    legal: 'PT Bunga Teratai',
  },
  hero: {
    kicker: `Pelayaran Samarinda sejak ${company.foundedYear}`,
    titleLead: 'Charter tongkang dan tugboat',
    titleAccent: 'dari Samarinda.',
    subtitle: `PT Bunga Teratai melayani charter tongkang, tugboat, dan angkutan curah dari Sungai Mahakam sejak ${company.foundedYear}. Armada kami mencakup ${stats.total} kapal yang dikelola langsung dari Samarinda.`,
    ctaQuote: 'Minta penawaran',
    ctaFleet: 'Lihat armada',
    mediaSrc: '/images/hero.webp',
    mediaAlt: 'KM Prince Soya berlayar di perairan Parepare didampingi tugboat',
    mediaCaption: 'KM Prince Soya bertolak dari Parepare. Foto: Tribun Parepare.',
  },
  stats: {
    kicker: 'Armada hari ini',
    title: 'Armada dalam',
    titleAccent: 'angka.',
    ghost: 'ANGKA',
    labels: {
      total: 'Total kapal',
      tugboats: 'Tugboat',
      barges: 'Tongkang',
      passenger: 'Kapal penumpang',
      spob: 'SPOB',
      since: 'Berdiri',
    },
  },
  services: {
    kicker: 'Layanan',
    title: 'Layanan',
    titleAccent: 'pelayaran dan armada.',
    ghost: 'LAYANAN',
    intro: 'Charter tongkang dan tugboat, angkutan curah, kapal penumpang, serta perawatan kapal melalui galangan grup.',
  },
  steps: {
    kicker: 'Alur charter',
    title: 'Cara kerja',
    titleAccent: 'pengajuan charter.',
    ghost: 'ALUR',
    intro: 'Empat langkah yang dijalani setiap permintaan charter.',
    cta: 'Kirim kebutuhan charter',
  },
  fleet: {
    kicker: 'Armada',
    title: 'Armada kami',
    titleAccent: `${stats.total} kapal.`,
    ghost: 'ARMADA',
    intro: 'Rincian kapal berdasarkan daftar armada perusahaan. Gunakan filter jenis kapal untuk melihat unit tertentu.',
    filterLabel: 'Saring jenis kapal',
    emptyEngine: 'Belum tersedia',
    noEngine: 'Tidak bermesin',
    typeLabels: {
      tugboat: 'Tugboat',
      barge: 'Tongkang',
      passenger: 'Kapal penumpang',
      spob: 'SPOB',
    } as Record<string, string>,
    categories: [
      { key: 'all', label: 'Semua' },
      { key: 'tugboat', label: 'Tugboat' },
      { key: 'barge', label: 'Tongkang' },
      { key: 'passenger', label: 'Kapal penumpang' },
      { key: 'spob', label: 'SPOB' },
    ],
    fields: {
      type: 'Jenis',
      builtIn: 'Dibuat',
      engine: 'Mesin',
      power: 'Daya',
      year: 'Tahun',
      gt: 'GT',
    },
    shownSuffix: 'kapal ditampilkan',
    note: 'Dimensi dan kapasitas muatan akan ditambahkan setelah diverifikasi.',
  },
  route: {
    kicker: 'Wilayah operasi',
    title: 'Dari Mahakam',
    titleAccent: 'ke pelabuhan tujuan.',
    ghost: 'RUTE',
    intro:
      'Peta ilustrasi berdasarkan pelabuhan yang pernah disinggahi armada. Rute tiap pengiriman mengikuti kesepakatan charter.',
    note: 'Peta ilustrasi, bukan skala geografis.',
    regionsLabel: 'Pelabuhan tercatat',
  },
  clients: {
    kicker: 'Klien',
    title: 'Klien kami,',
    titleAccent: 'pengirim batu bara dan logistik.',
    ghost: 'KLIEN',
    intro: 'Perusahaan yang tercatat dalam kontrak dan pengiriman armada.',
  },
  about: {
    kicker: 'Tentang',
    title: 'Berlayar dari Samarinda',
    titleAccent: 'sejak 1994.',
    ghost: 'TENTANG',
    body1:
      'PT Bunga Teratai didirikan di Samarinda pada 1994 untuk melayani transportasi laut penumpang dan barang. Sejak itu armada bertambah hingga mencakup tugboat, tongkang, kapal penumpang, dan SPOB.',
    body2:
      'Perawatan kapal ditangani galangan PT Syukur Bersaudara, bagian dari grup yang sama.',
    timelineLabel: 'Tonggak',
    groupLabel: 'Grup usaha',
    groupLink: 'Lihat galangan',
    mediaSrc: '/images/boarding.webp',
    mediaAlt: 'Penumpang naik ke KM Prince Soya melalui tangga di Pelabuhan Samarinda',
    mediaCaption: 'Penumpang memasuki KM Prince Soya di Pelabuhan Samarinda. Foto: Dimas / MKN / Radar Media Network.',
    mediaWidth: 1400,
    mediaHeight: 1050,
  },
  contact: {
    kicker: 'Kontak',
    title: 'Kirim kebutuhan',
    titleAccent: 'charter.',
    ghost: 'KONTAK',
    intro:
      'Pilih jenis kebutuhan di bawah. WhatsApp akan terbuka dengan pesan yang sudah kami siapkan. Tidak ada data yang dikirim atau disimpan di situs ini.',
    addressLabel: 'Alamat',
    whatsappLabel: 'WhatsApp',
    needsLabel: 'Pilih kebutuhan',
    whatsappDisplay: '+62 812-5807-0694',
    emptyNote: 'Nomor WhatsApp sedang dikonfirmasi. Silakan gunakan alamat di samping.',
  },
  footer: {
    tagline: 'Pelayaran dan charter tongkang serta tugboat dari Samarinda.',
    navLabel: 'Navigasi',
    contactLabel: 'Kontak',
    credit: 'Kredit foto tercantum pada keterangan gambar.',
  },
} as const
