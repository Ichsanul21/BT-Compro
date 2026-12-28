import { fleet, getFleetStats } from './fleet.ts'

const stats = getFleetStats(fleet)

export const company = {
  legalName: 'PT Bunga Teratai',
  shortName: 'Bunga Teratai',
  locationLabel: 'Samarinda',
  foundedYear: 1994,
  foundedDate: '27 Juni 1994',
  address: {
    street: 'Jl. Mulawarman No. 23',
    district: 'Kel. Pelabuhan, Kec. Samarinda Kota',
    region: 'Samarinda, Kalimantan Timur',
    postalCode: '75112',
    country: 'Indonesia',
  },
  phone: '(0541) 731034',
  phoneHref: 'tel:+62541731034',
  branch: {
    label: 'Kantor Cabang',
    city: 'Parepare',
    street: 'Jl. Dg. Parani No. 27',
    district: 'Kota Parepare',
    region: 'Sulawesi Selatan',
    country: 'Indonesia',
  },
  branchPhone: '(0421) 23238',
  branchPhoneHref: 'tel:+6242123238',
  emails: ['adm.teratai@gmail.com', 'adm2.teratai@gmail.com'],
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
    body: 'Charter tongkang dan tugboat untuk pengiriman sungai maupun laut. Tongkang dan tugboat disewakan sebagai satu paket, seluruhnya milik perusahaan sendiri.',
  },
  {
    id: 'bulk',
    title: 'Angkutan batu bara dan curah',
    body: 'Angkutan batu bara dan muatan curah dari Sungai Mahakam menuju pelabuhan tujuan. Rute, jadwal, dan volume dibicarakan per pengiriman.',
  },
  {
    id: 'passenger',
    title: 'Kapal penumpang Samarinda dan Parepare',
    body: 'Kapal penumpang melayani rute Samarinda ke Parepare. Salah satunya berjenis Ro-Ro, panjang sekitar 97 meter dan lebar 14 meter.',
  },
  {
    id: 'shipyard',
    title: 'Galangan kapal dan reparasi',
    body: 'Perawatan dan perbaikan kapal ditangani PT Syukur Bersaudara, galangan kapal di Samarinda dan bagian dari grup yang sama.',
    link: { label: 'Lihat PT Syukur Bersaudara', href: company.shipyard.url },
  },
  {
    id: 'agency',
    title: 'Keagenan kapal di Samarinda',
    body: 'Jasa keagenan untuk kapal masuk dan keluar Samarinda. Kami mengurus izin pelabuhan, koordinasi dengan pengirim, pemilik kapal, dan otoritas pelabuhan, serta perpanjangan dokumen kapal.',
  },
  {
    id: 'port',
    title: 'Dukungan operasional pelabuhan',
    body: 'Operasi kargo di terminal dan pelabuhan, pengisian bahan bakar, pembongkaran, pergantian awak, transportasi awak, dan pengaturan dermaga.',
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
    body: 'Tugboat menarik tongkang di Sungai Mahakam dan perairan sekitar Samarinda, menjaga muatan tetap bergerak mengikuti arus.',
  },
  {
    key: 'barge',
    count: stats.barges,
    label: 'Tongkang',
    body: 'Tongkang membawa batu bara dan muatan curah dari pedalaman Kalimantan Timur menuju pelabuhan tujuan.',
  },
  {
    key: 'passenger',
    count: stats.passenger,
    label: 'Kapal penumpang',
    body: 'Kapal penumpang melayani rute Samarinda ke Parepare, membawa penumpang pulang dan memulai perjalanan.',
  },
  {
    key: 'cargo',
    count: stats.cargo,
    label: 'Kapal kargo',
    body: 'Kapal kargo melayani angkutan barang di rute Samarinda ke Parepare.',
  },
  {
    key: 'tanker',
    count: stats.tanker,
    label: 'Kapal tanki',
    body: 'Kapal tanki minyak melengkapi operasi armada perusahaan.',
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
    body: 'Didirikan di Samarinda sebagai perusahaan pelayaran untuk melayani transportasi laut penumpang dan barang.',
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
    body: 'Ceritakan jenis muatan, rute, dan perkiraan jadwal charter tongkang atau tugboat melalui WhatsApp.',
  },
  {
    number: '02',
    title: 'Penawaran',
    body: 'Kami menghitung kebutuhan armada. Penawaran dikirim secara tertulis.',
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
    titleLead: 'Charter tongkang dan tugboat,',
    titleAccent: 'dari Samarinda ke pelabuhan tujuan.',
    subtitle: `Sejak ${company.foundedYear}, PT Bunga Teratai melayani charter tongkang, tugboat, dan angkutan batu bara dari Sungai Mahakam, serta kapal penumpang Samarinda ke Parepare. Armada kami ${stats.total} unit, seluruhnya milik perusahaan dan dirawat di galangan grup.`,
    ctaQuote: 'Hubungi via WhatsApp',
    ctaStory: 'Baca cerita kami',
    mediaSrc: '/images/tug.webp',
    mediaAlt: 'Tugboat PT Bunga Teratai berlayar di perairan Samarinda',
    mediaCaption: 'Tugboat PT Bunga Teratai saat berlayar. Foto: dokumentasi PT Syukur Bersaudara.',
  },
  stats: {
    labels: {
      total: 'Total kapal',
      tugboats: 'Tugboat',
      barges: 'Tongkang',
      passenger: 'Kapal penumpang',
      cargo: 'Kapal kargo',
      tanker: 'Kapal tanki',
      since: 'Berdiri',
    },
  },
  about: {
    title: 'Berawal dari Samarinda,',
    titleAccent: 'tumbuh bersama sungai.',
    body1: `PT Bunga Teratai adalah perusahaan pelayaran di Samarinda yang didirikan pada ${company.foundedDate} untuk melayani transportasi laut penumpang dan barang. Armada kami bertambah dan layanan meluas ke charter tongkang, tugboat, angkutan batu bara dan curah, kapal penumpang, kapal kargo, kapal tanki, serta perawatan kapal.`,
    body2:
      'Perawatan dan perbaikan kapal ditangani PT Syukur Bersaudara, galangan kapal di Samarinda dan bagian dari grup yang sama. Grup usaha juga menaungi PT Dwi Karya Kaltim di bidang transportir BBM lewat kapal dan PT Tata Armada Bersama di bidang angkutan barang.',
    body3:
      'PT Bunga Teratai berstatus Penanaman Modal Dalam Negeri dan menjadi anggota Persatuan Perusahaan Pelayaran Niaga Nasional Indonesia (INSA). Penerapan manajemen keselamatan mengacu pada regulasi nasional dan internasional. Perusahaan memiliki Document of Compliance (DOC) dan Safety Management Certificate (SMC) dari Biro Klasifikasi Indonesia.',
    vision: 'Menjadi perusahaan pelayaran yang sehat dan andal di tingkat nasional.',
    mission: 'Mendukung kebijakan pemerintah di bidang angkutan laut.',
    pills: ['Berdiri 27 Juni 1994', 'Samarinda, Kaltim', 'PMDN', 'Anggota INSA', 'Grup PT Syukur Bersaudara'],
    groupLink: 'Kunjungi PT Syukur Bersaudara',
    mediaSrc: '/images/tug-docking.webp',
    mediaAlt: 'Tugboat PT Bunga Teratai menjalani perawatan di galangan kapal PT Syukur Bersaudara, Samarinda',
    mediaCaption: 'Perawatan tugboat di galangan kapal grup PT Syukur Bersaudara. Foto: dokumentasi PT Syukur Bersaudara.',
    mediaWidth: 1200,
    mediaHeight: 900,
  },
  fleet: {
    title: `${stats.total} kapal,`,
    titleAccent: 'satu tim di air.',
    intro:
      'Armada charter tongkang dan tugboat kami terdiri dari lima jenis kapal. Seluruhnya milik perusahaan dan dirawat di galangan grup.',
    unitLabel: 'unit',
    closing:
      'Armada kami melayani pengiriman muatan curah, charter tongkang dan tugboat, angkutan penumpang, serta angkutan barang di rute Samarinda ke Parepare. Kebutuhan jenis dan jumlah unit dibahas saat diskusi.',
  },
  services: {
    title: 'Yang kami kerjakan,',
    titleAccent: 'di air dan di galangan.',
    intro:
      'Kapal bukan satu-satunya pekerjaan kami. Layanan charter tongkang dan tugboat, angkutan batu bara, kapal penumpang, dan galangan kapal berjalan berdampingan setiap hari.',
    mediaSrc: '/images/hero.webp',
    mediaAlt: 'Kapal penumpang PT Bunga Teratai berlayar menuju Parepare didampingi tugboat',
    mediaCaption: 'Kapal penumpang PT Bunga Teratai bertolak dari Parepare. Foto: Tribun Parepare.',
    insetSrc: '/images/boarding.webp',
    insetAlt: 'Penumpang naik ke kapal penumpang PT Bunga Teratai di Pelabuhan Samarinda',
  },
  steps: {
    title: 'Dari percakapan pertama',
    titleAccent: 'ke jadwal berangkat.',
    intro: 'Setiap pengiriman dimulai dari kebutuhan yang jelas. Empat tahap ini berlaku untuk semua permintaan charter tongkang, tugboat, dan angkutan curah.',
    cta: 'Sampaikan kebutuhan Anda',
  },
  context: {
    title: 'Sungai menentukan jadwal,',
    titleAccent: 'kami menyesuaikan diri.',
    body1:
      'Sungai Mahakam adalah jalur utama angkutan batu bara dari pedalaman Kalimantan Timur menuju pelabuhan. Arus, pasang surut, dan pendangkalan di muara ikut menentukan waktu keberangkatan yang aman.',
    body2:
      'Pengalaman di Sungai Mahakam membentuk cara kami bekerja. Waktu keberangkatan menyesuaikan kondisi air. Perawatan armada dilakukan di galangan kapal grup di Samarinda.',
    statValue: '±200',
    statLabel: 'pergerakan kapal per hari di Sungai Mahakam',
    statSource: 'Sumber: Kaltim Kece, September 2025.',
  },
  clients: {
    title: 'Klien kami,',
    titleAccent: 'pengirim batu bara dan logistik.',
    intro: 'Perusahaan logistik dan pengirim batu bara yang tercatat dalam kontrak dan pengiriman armada kami.',
  },
  contact: {
    title: 'Mari bicara soal',
    titleAccent: 'pengiriman Anda.',
    intro:
      'Ceritakan kebutuhan charter tongkang, tugboat, angkutan batu bara, kapal penumpang, atau keagenan kapal. Kantor pusat kami di Samarinda dan kantor cabang di Parepare. Pilih topik di bawah. WhatsApp terbuka berisi pesan yang sudah kami siapkan. Pesan itu bisa diubah sebelum dikirim. Tidak ada data yang dikirim atau disimpan di situs ini.',
    addressLabel: 'Kantor Pusat',
    branchLabel: 'Kantor Cabang',
    phoneLabel: 'Telepon',
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    needsLabel: 'Pilih topik pembicaraan',
    whatsappDisplay: '+62 812-5807-0694',
    emptyNote: 'Nomor WhatsApp sedang dikonfirmasi. Silakan gunakan alamat di samping.',
  },
  footer: {
    tagline: 'PT Bunga Teratai melayani charter tongkang dan tugboat, angkutan batu bara dan curah, serta kapal penumpang Samarinda ke Parepare sejak 1994.',
    navLabel: 'Navigasi',
    contactLabel: 'Kontak',
    credit: 'Kredit foto tercantum pada keterangan gambar.',
  },
} as const
