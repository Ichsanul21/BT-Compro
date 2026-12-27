import { fleet, getFleetStats } from './fleet.ts'

const stats = getFleetStats(fleet)

const tugboats = fleet.filter((vessel) => vessel.type === 'tugboat')
const barges = fleet.filter((vessel) => vessel.type === 'barge')
const range = (years: number[]) => `${Math.min(...years)} dan ${Math.max(...years)}`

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
    description: 'Galangan kapal dan reparasi di Samarinda, bagian dari grup usaha yang sama.',
  },
} as const

export interface NavItem {
  id: string
  label: string
}

export const navItems: readonly NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'armada', label: 'Armada' },
  { id: 'layanan', label: 'Layanan' },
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
    body: 'Tongkang dan tugboat dapat dicharter sebagai satu paket untuk pengiriman sungai maupun laut. Seluruh unit milik perusahaan sendiri.',
  },
  {
    id: 'bulk',
    title: 'Angkutan batu bara dan curah',
    body: 'Batu bara dan muatan curah diangkut dari Sungai Mahakam menuju pelabuhan tujuan. Rute, jadwal, dan volume dibicarakan per pengiriman.',
  },
  {
    id: 'passenger',
    title: 'Kapal penumpang Samarinda dan Parepare',
    body: 'Kapal penumpang kami melayani rute Samarinda ke Parepare. Salah satu unit berjenis Ro-Ro dengan panjang sekitar 97 meter dan lebar 14 meter.',
  },
  {
    id: 'shipyard',
    title: 'Galangan kapal dan reparasi',
    body: 'Perawatan dan perbaikan kapal ditangani PT Syukur Bersaudara, galangan kapal di grup yang sama.',
    link: { label: 'Lihat PT Syukur Bersaudara', href: company.shipyard.url },
  },
]

export interface FleetGroup {
  key: string
  count: number
  label: string
  body: string
}

export const fleetGroups: readonly FleetGroup[] = [
  {
    key: 'tugboat',
    count: stats.tugboats,
    label: 'Tugboat',
    body: `Menggerakkan tongkang di Sungai Mahakam dan perairan sekitarnya. Dibangun di Samarinda antara ${range(tugboats.map((v) => v.year))}.`,
  },
  {
    key: 'barge',
    count: stats.barges,
    label: 'Tongkang',
    body: `Mengangkut batu bara dan muatan curah. Dibuat di Batam antara ${range(barges.map((v) => v.year))}.`,
  },
  {
    key: 'passenger',
    count: stats.passenger,
    label: 'Kapal penumpang',
    body: 'Menghubungkan Samarinda dan Parepare. Salah satunya berjenis Ro-Ro dengan panjang sekitar 97 meter.',
  },
  {
    key: 'spob',
    count: stats.spob,
    label: 'SPOB',
    body: 'Self-propelled oil barge dalam armada perusahaan.',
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

export interface CharterStep {
  number: string
  title: string
  body: string
}

export const charterSteps: readonly CharterStep[] = [
  {
    number: '01',
    title: 'Kirim kebutuhan',
    body: 'Ceritakan jenis muatan, rute, dan perkiraan jadwal melalui WhatsApp.',
  },
  {
    number: '02',
    title: 'Penawaran',
    body: 'Kebutuhan armada dihitung, lalu penawaran dikirim secara tertulis.',
  },
  {
    number: '03',
    title: 'Kontrak',
    body: 'Jadwal, ruang lingkup, dan biaya dituangkan dalam kontrak.',
  },
  {
    number: '04',
    title: 'Operasi',
    body: 'Armada berangkat sesuai jadwal yang disepakati.',
  },
]

export const clients: readonly string[] = [
  'PT Ancara Logistics Indonesia',
  'PT Dekonaba Laju Bersama',
  'PT Bumi Laut Shipping Service',
  'PT Maritim Sanjaya Berkah',
  'PT Krakatau Samudera Solusi',
]

export const chapters = {
  about: { number: '01', label: 'Perusahaan' },
  fleet: { number: '02', label: 'Armada' },
  services: { number: '03', label: 'Layanan' },
  process: { number: '04', label: 'Cara kerja' },
  context: { number: '05', label: 'Konteks' },
  clients: { number: '06', label: 'Klien' },
  contact: { number: '07', label: 'Kontak' },
} as const

export const content = {
  brand: {
    name: 'Bunga Teratai',
    place: 'Samarinda',
    legal: 'PT Bunga Teratai',
  },
  nav: {
    cta: 'Hubungi kami',
  },
  hero: {
    coords: '0°30′S · 117°09′E',
    location: 'Samarinda, Kalimantan Timur',
    titleLead: 'Pelayaran yang berangkat',
    titleAccent: 'dari Samarinda.',
    subtitle: `PT Bunga Teratai mengelola armada sendiri untuk mengangkut batu bara, muatan curah, dan penumpang. Kami berbasis di Samarinda dan bekerja di jalur Sungai Mahakam sejak ${company.foundedYear}.`,
    ctaQuote: 'Hubungi via WhatsApp',
    ctaAbout: 'Kenali perusahaan',
    mediaSrc: '/images/hero.webp',
    mediaAlt: 'Kapal penumpang PT Bunga Teratai berlayar di perairan Parepare didampingi tugboat',
    mediaCaption: 'Kapal penumpang PT Bunga Teratai bertolak dari Parepare. Foto: Tribun Parepare.',
  },
  stats: {
    eyebrowLeft: 'Ringkasan armada',
    eyebrowRight: 'Samarinda · Sejak 1994',
    labels: {
      total: 'Total kapal',
      tugboats: 'Tugboat',
      barges: 'Tongkang',
      passenger: 'Kapal penumpang',
      spob: 'SPOB',
      since: 'Berdiri',
    },
  },
  about: {
    title: 'Perusahaan pelayaran',
    titleAccent: 'yang tumbuh dari Samarinda.',
    body1: `PT Bunga Teratai didirikan di Samarinda pada ${company.foundedYear} untuk melayani transportasi laut penumpang dan barang. Sejak itu armada bertambah, dari tugboat dan tongkang hingga kapal penumpang dan SPOB.`,
    body2:
      'Pengiriman yang baik dimulai dari kapal yang terawat. Karena itu perawatan armada ditangani galangan kapal grup, PT Syukur Bersaudara, di Samarinda.',
    facts: [
      { label: 'Didirikan', value: '1994, Samarinda' },
      { label: 'Grup usaha', value: 'PT Syukur Bersaudara' },
      { label: 'Fokus', value: 'Angkutan laut dan penumpang' },
    ],
    groupLabel: 'Galangan grup',
    groupLink: 'Kunjungi PT Syukur Bersaudara',
    mediaSrc: '/images/boarding.webp',
    mediaAlt: 'Penumpang naik ke kapal penumpang PT Bunga Teratai melalui tangga di Pelabuhan Samarinda',
    mediaCaption:
      'Penumpang memasuki kapal di Pelabuhan Samarinda. Foto: Dimas / MKN / Radar Media Network.',
    mediaWidth: 1400,
    mediaHeight: 1050,
  },
  fleet: {
    title: `${stats.total} kapal,`,
    titleAccent: 'dikelola sendiri.',
    intro:
      'Empat jenis kapal bekerja bersama. Seluruhnya milik perusahaan dan dirawat di galangan grup.',
    unitLabel: 'unit',
    closing:
      'Komposisi ini membuat kami bisa melayani pengiriman muatan curah, charter armada, dan angkutan penumpang dari satu koordinasi. Kebutuhan jenis dan jumlah unit dibahas saat diskusi.',
  },
  services: {
    title: 'Empat pekerjaan,',
    titleAccent: 'yang saling menopang.',
    intro:
      'Tongkang dan tugboat mengangkut muatan. Kapal penumpang melayani rute Samarinda dan Parepare. Galangan grup menjaga armada tetap siap beroperasi.',
  },
  steps: {
    title: 'Dari percakapan pertama',
    titleAccent: 'ke jadwal berangkat.',
    intro: 'Setiap pengiriman dimulai dari kebutuhan yang jelas. Empat tahap ini berlaku untuk semua permintaan charter.',
    cta: 'Sampaikan kebutuhan Anda',
  },
  context: {
    title: 'Jadwal mengikuti',
    titleAccent: 'irama Sungai Mahakam.',
    body1:
      'Sungai Mahakam adalah jalur utama pengangkutan batu bara dari pedalaman Kalimantan Timur menuju pelabuhan. Arus, pasang surut, dan pendangkalan di muara ikut menentukan waktu keberangkatan yang aman.',
    body2:
      'Pengalaman di sungai ini membentuk cara kami bekerja. Waktu keberangkatan dapat disesuaikan dengan kondisi air, dan armada dirawat sendiri lewat galangan grup agar siap saat jadwal tiba.',
    statValue: '±200',
    statLabel: 'pergerakan kapal per hari di Sungai Mahakam',
    statSource: 'Sumber: Kaltim Kece, September 2025.',
  },
  clients: {
    title: 'Klien kami,',
    titleAccent: 'pengirim batu bara dan logistik.',
    intro: 'Perusahaan yang tercatat dalam kontrak dan pengiriman armada.',
  },
  contact: {
    title: 'Mari bicara soal',
    titleAccent: 'pengiriman Anda.',
    intro:
      'Ceritakan jenis muatan, rute, atau kebutuhan kapal. Pilih topik di bawah dan WhatsApp akan terbuka dengan pesan yang sudah kami siapkan. Anda dapat mengubahnya sebelum mengirim. Tidak ada data yang dikirim atau disimpan di situs ini.',
    addressLabel: 'Kantor',
    whatsappLabel: 'WhatsApp',
    needsLabel: 'Pilih topik pembicaraan',
    whatsappDisplay: '+62 812-5807-0694',
    emptyNote: 'Nomor WhatsApp sedang dikonfirmasi. Silakan gunakan alamat di samping.',
  },
  footer: {
    tagline: 'Pelayaran, charter tongkang dan tugboat, serta kapal penumpang dari Samarinda. Berdiri sejak 1994.',
    navLabel: 'Navigasi',
    contactLabel: 'Kontak',
    credit: 'Kredit foto tercantum pada keterangan gambar.',
  },
} as const
