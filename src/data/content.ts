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
    body: 'Kapal penumpang kami melayani rute Samarinda ke Parepare. Salah satunya berjenis Ro-Ro dengan panjang sekitar 97 meter dan lebar 14 meter.',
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
    body: 'Bekerja menarik tongkang di Sungai Mahakam dan perairan sekitarnya, menjaga muatan tetap bergerak mengikuti arus.',
  },
  {
    key: 'barge',
    count: stats.barges,
    label: 'Tongkang',
    body: 'Membawa batu bara dan muatan curah dari pedalaman menuju pelabuhan tujuan.',
  },
  {
    key: 'passenger',
    count: stats.passenger,
    label: 'Kapal penumpang',
    body: 'Menghubungkan Samarinda dan Parepare, membawa orang pulang dan memulai perjalanan.',
  },
  {
    key: 'spob',
    count: stats.spob,
    label: 'SPOB',
    body: 'Melengkapi operasi armada sebagai self-propelled oil barge.',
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
    titleLead: 'Dari Sungai Mahakam,',
    titleAccent: 'ke pelabuhan tujuan.',
    subtitle: `Sejak ${company.foundedYear}, PT Bunga Teratai mengelola armada sendiri untuk mengangkut batu bara, muatan curah, dan penumpang. Kami tumbuh bersama Samarinda dan sungai yang membentuk kotanya.`,
    ctaQuote: 'Hubungi via WhatsApp',
    ctaStory: 'Baca cerita kami',
    mediaSrc: '/images/tug.webp',
    mediaAlt: 'Tugboat PT Bunga Teratai berlayar di perairan',
    mediaCaption: 'Tugboat PT Bunga Teratai saat berlayar. Foto: dokumentasi PT Syukur Bersaudara.',
  },
  stats: {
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
    title: 'Berawal dari Samarinda,',
    titleAccent: 'tumbuh bersama sungai.',
    body1: `PT Bunga Teratai didirikan di Samarinda pada ${company.foundedYear} untuk melayani transportasi laut penumpang dan barang. Seiring waktu, armada bertambah dan pekerjaan kami meluas: mengangkut batu bara dan muatan curah, melayani penumpang, hingga merawat kapal sendiri.`,
    body2:
      'Perawatan kapal ditangani galangan PT Syukur Bersaudara, bagian dari grup yang sama. Bagi kami, kapal yang terawat adalah awal dari pengiriman yang bisa diandalkan.',
    pills: ['Berdiri 1994', 'Samarinda, Kaltim', 'Grup PT Syukur Bersaudara'],
    groupLink: 'Kunjungi PT Syukur Bersaudara',
    mediaSrc: '/images/tug-docking.webp',
    mediaAlt: 'Tugboat PT Bunga Teratai menjalani perawatan di galangan PT Syukur Bersaudara',
    mediaCaption: 'Perawatan tugboat di galangan grup PT Syukur Bersaudara. Foto: dokumentasi PT Syukur Bersaudara.',
    mediaWidth: 1200,
    mediaHeight: 900,
  },
  fleet: {
    title: `${stats.total} kapal,`,
    titleAccent: 'satu tim di air.',
    intro:
      'Armada kami terdiri dari empat jenis kapal. Semuanya milik perusahaan dan dirawat di galangan grup.',
    unitLabel: 'unit',
    closing:
      'Komposisi ini membuat kami bisa melayani pengiriman muatan curah, charter armada, dan angkutan penumpang dari satu koordinasi. Kebutuhan jenis dan jumlah unit dibahas saat diskusi.',
  },
  services: {
    title: 'Yang kami kerjakan,',
    titleAccent: 'di air dan di galangan.',
    intro:
      'Kapal bukan satu-satunya pekerjaan kami. Di balik setiap pengiriman ada jadwal, muatan, dan perawatan yang harus berjalan bersamaan.',
    mediaSrc: '/images/hero.webp',
    mediaAlt: 'Kapal penumpang PT Bunga Teratai berlayar di perairan Parepare didampingi tugboat',
    mediaCaption: 'Kapal penumpang PT Bunga Teratai bertolak dari Parepare. Foto: Tribun Parepare.',
    insetSrc: '/images/boarding.webp',
    insetAlt: 'Penumpang naik ke kapal penumpang PT Bunga Teratai di Pelabuhan Samarinda',
  },
  steps: {
    title: 'Dari percakapan pertama',
    titleAccent: 'ke jadwal berangkat.',
    intro: 'Setiap pengiriman dimulai dari kebutuhan yang jelas. Empat tahap ini berlaku untuk semua permintaan charter.',
    cta: 'Sampaikan kebutuhan Anda',
  },
  context: {
    title: 'Sungai menentukan jadwal,',
    titleAccent: 'kami menyesuaikan diri.',
    body1:
      'Sungai Mahakam adalah jalur utama pengangkutan batu bara dari pedalaman Kalimantan Timur menuju pelabuhan. Arus, pasang surut, dan pendangkalan di muara ikut menentukan waktu keberangkatan yang aman.',
    body2:
      'Pengalaman di sungai ini membentuk cara kami bekerja. Waktu keberangkatan dapat disesuaikan dengan kondisi air, dan armada dirawat lewat galangan grup agar siap saat jadwal tiba.',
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
