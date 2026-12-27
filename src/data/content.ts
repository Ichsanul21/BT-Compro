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
    body: `${stats.tugboats} tugboat dan ${stats.barges} tongkang milik sendiri untuk kebutuhan angkutan laut dan sungai. Tersedia dalam pasangan tugboat dan tongkang.`,
  },
  {
    id: 'bulk',
    title: 'Angkutan batu bara dan curah',
    body: 'Pengangkutan batu bara dan muatan curah dari Sungai Mahakam menuju pelabuhan tujuan.',
  },
  {
    id: 'passenger',
    title: 'Kapal penumpang Samarinda sampai Parepare',
    body: 'KM Prince Soya melayani rute Samarinda ke Parepare. Kapal Ro-Ro dengan panjang sekitar 97 meter dan lebar 14 meter.',
  },
  {
    id: 'shipyard',
    title: 'Galangan kapal dan reparasi',
    body: 'Perawatan dan perbaikan armada lewat PT Syukur Bersaudara, galangan kapal dalam grup usaha yang sama.',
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
    body: 'Dimulai sebagai perusahaan jasa transportasi laut penumpang dan barang di Samarinda.',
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
    body: 'Kami hitung kebutuhan armada lalu mengirim penawaran.',
  },
  {
    number: '03',
    title: 'Kontrak',
    body: 'Kesepakatan charter dituangkan dalam kontrak.',
  },
  {
    number: '04',
    title: 'Operasi',
    body: 'Armada beroperasi sesuai jadwal dalam kontrak.',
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
    titleLead: 'Tongkang bergerak.',
    titleAccent: 'Muatan sampai.',
    subtitle: `Sejak ${company.foundedYear}, PT Bunga Teratai melayani charter tongkang, tugboat, dan angkutan curah dari Sungai Mahakam. Armada ${stats.total} kapal milik sendiri.`,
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
    title: 'Empat lini',
    titleAccent: 'yang berjalan di air.',
    ghost: 'LAYANAN',
    intro: 'Dari charter armada sampai perawatan di galangan grup.',
  },
  steps: {
    kicker: 'Alur charter',
    title: 'Dari kebutuhan',
    titleAccent: 'ke kapal berangkat.',
    ghost: 'ALUR',
    intro: 'Empat langkah, dikerjakan tim yang sama.',
    cta: 'Kirim kebutuhan charter',
  },
  fleet: {
    kicker: 'Armada',
    title: `${stats.total} kapal`,
    titleAccent: 'satu daftar yang bisa diperiksa.',
    ghost: 'ARMADA',
    intro: 'Data dari daftar armada perusahaan. Pilih jenis kapal untuk menyaring.',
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
    note: 'Dimensi dan kapasitas muatan menyusul setelah verifikasi.',
  },
  route: {
    kicker: 'Wilayah operasi',
    title: 'Dari Mahakam',
    titleAccent: 'ke pelabuhan tujuan.',
    ghost: 'RUTE',
    intro:
      'Peta ilustrasi wilayah operasi berdasarkan pelabuhan yang tercatat disinggahi armada. Rute aktual mengikuti kesepakatan charter.',
    note: 'Peta ilustrasi, bukan skala geografis.',
    regionsLabel: 'Pelabuhan tercatat',
  },
  clients: {
    kicker: 'Klien',
    title: 'Dipercaya pengirim',
    titleAccent: 'batu bara dan logistik.',
    ghost: 'KLIEN',
    intro: 'Nama klien yang tercatat dalam kontrak dan pengiriman armada.',
  },
  about: {
    kicker: 'Tentang',
    title: 'Pelayaran Sungai Mahakam',
    titleAccent: 'sejak 1994.',
    ghost: 'TENTANG',
    body1:
      'PT Bunga Teratai didirikan di Samarinda pada 1994 untuk jasa transportasi laut penumpang dan barang. Armada terus bertambah dan kini mencakup tugboat, tongkang, kapal penumpang, dan SPOB.',
    body2:
      'Perawatan armada ditopang galangan kapal grup PT Syukur Bersaudara di Samarinda.',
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
      'Pilih kebutuhan, WhatsApp terbuka dengan pesan yang sudah terisi. Tidak ada data yang dikirim atau disimpan di situs ini.',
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
