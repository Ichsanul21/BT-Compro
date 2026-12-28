import { fleet, getFleetStats } from './fleet.ts'

const stats = getFleetStats(fleet)

export const company = {
  legalName: 'PT Bunga Teratai',
  shortName: 'Bunga Teratai',
  locationLabel: 'Samarinda',
  foundedYear: 1994,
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
  legal: {
    nib: '8120210011463',
    siupal: 'BXXV-242/AL.58',
    npwp: '01.614.919.7-722.000',
    kbli: [
      { code: '52221', label: 'Aktivitas Pelayanan Kepelabuhanan Laut' },
      { code: '50111', label: 'Angkutan Laut Dalam Negeri Liner dan Tramper untuk Penumpang' },
      { code: '50132', label: 'Angkutan Laut Perairan Pelabuhan Dalam Negeri untuk Barang' },
    ],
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
    body: 'Charter tongkang dan tugboat tersedia untuk pengiriman sungai maupun laut. Unit disewakan dalam satu paket dengan skema time charter atau freight charter. Seluruh unit milik perusahaan.',
  },
  {
    id: 'bulk',
    title: 'Angkutan batu bara dan kargo curah',
    body: 'Angkutan batu bara dan kargo curah dari Sungai Mahakam menuju pelabuhan tujuan. Rute, jadwal, dan volume muatan dibicarakan per pengiriman.',
  },
  {
    id: 'passenger',
    title: 'Kapal penumpang Samarinda dan Parepare',
    body: 'Kapal penumpang berjenis Ro-Ro melayani rute Samarinda ke Parepare. Panjang kapal sekitar 97 meter dan lebar 14 meter.',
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
    body: 'Layanan keagenan kapal untuk kapal masuk dan keluar Samarinda. Ruang lingkup mencakup izin pelabuhan, koordinasi dengan pengirim, pemilik kapal, dan otoritas pelabuhan, serta perpanjangan dan pembaruan dokumen kapal.',
  },
  {
    id: 'port',
    title: 'Dukungan operasional pelabuhan',
    body: 'Dukungan operasional pelabuhan meliputi operasi kargo di terminal dan pelabuhan, pengisian bahan bakar, pembongkaran, pergantian dan transportasi awak, serta pengaturan dermaga.',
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
    body: 'Tugboat menarik tongkang di Sungai Mahakam dan perairan sekitar Samarinda untuk menjaga kelancaran pengiriman mengikuti arus.',
  },
  {
    key: 'barge',
    count: stats.barges,
    label: 'Tongkang',
    body: 'Tongkang mengangkut batu bara dan kargo curah dari pedalaman Kalimantan Timur menuju pelabuhan tujuan.',
  },
  {
    key: 'passenger',
    count: stats.passenger,
    label: 'Kapal penumpang',
    body: 'Kapal penumpang melayani angkutan penumpang pada rute Samarinda ke Parepare.',
  },
  {
    key: 'cargo',
    count: stats.cargo,
    label: 'Kapal kargo',
    body: 'Kapal kargo melayani angkutan barang pada rute Samarinda ke Parepare.',
  },
  {
    key: 'tanker',
    count: stats.tanker,
    label: 'Kapal tanki',
    body: 'Kapal tanki minyak mendukung kebutuhan operasional armada perusahaan.',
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
    body: 'Didirikan di Samarinda pada tahun 1994 sebagai perusahaan pelayaran untuk melayani transportasi laut penumpang dan barang.',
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
    body: 'Sampaikan jenis muatan, rute, dan perkiraan jadwal charter tongkang atau tugboat melalui WhatsApp.',
  },
  {
    number: '02',
    title: 'Penawaran',
    body: 'Kami menghitung kebutuhan armada dan mengirimkan penawaran tertulis.',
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
    subtitle: `PT Bunga Teratai adalah perusahaan pelayaran di Samarinda yang didirikan pada tahun ${company.foundedYear}. Kami melayani charter tongkang dan tugboat, angkutan batu bara dan kargo curah, kapal penumpang Samarinda ke Parepare, serta keagenan kapal. Armada kami ${stats.total} unit, seluruhnya milik perusahaan dan perawatannya ditangani galangan grup.`,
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
    title: 'Pelayaran Samarinda sejak 1994,',
    titleAccent: 'melayani angkutan laut nasional.',
    body1: `PT Bunga Teratai adalah perusahaan pelayaran di Samarinda yang didirikan pada tahun ${company.foundedYear}. Selama lebih dari 30 tahun, perusahaan melayani transportasi laut penumpang dan barang, serta mengembangkan layanan ke charter tongkang, tugboat, angkutan batu bara dan kargo curah, kapal penumpang, kapal kargo, dan kapal tanki.`,
    body2:
      'Perawatan dan perbaikan kapal ditangani PT Syukur Bersaudara, galangan kapal di Samarinda dan bagian dari grup yang sama. Afiliasi perusahaan meliputi PT Dwi Karya Kaltim di bidang transportir BBM melalui kapal, PT Tata Armada Bersama di bidang angkutan barang, dan PT Saha Agropalm Mandiri di bidang perkebunan kelapa sawit.',
    body3:
      'PT Bunga Teratai berstatus Penanaman Modal Dalam Negeri (PMDN) dan terdaftar sebagai anggota Persatuan Perusahaan Pelayaran Niaga Nasional Indonesia (INSA). Penerapan manajemen keselamatan mengacu pada regulasi nasional dan internasional. Perusahaan memiliki Document of Compliance (DOC) dan Safety Management Certificate (SMC) dari Biro Klasifikasi Indonesia.',
    vision: 'Menjadi perusahaan pelayaran yang sehat dan andal di tingkat nasional.',
    mission: 'Mendukung kebijakan pemerintah di bidang angkutan laut.',
    pills: ['Berdiri 1994', 'Samarinda, Kaltim', 'PMDN', 'Anggota INSA', 'Grup PT Syukur Bersaudara'],
    groupLink: 'Kunjungi PT Syukur Bersaudara',
    mediaSrc: '/images/tug-docking.webp',
    mediaAlt: 'Tugboat PT Bunga Teratai menjalani perawatan di galangan kapal PT Syukur Bersaudara, Samarinda',
    mediaCaption: 'Perawatan tugboat di galangan kapal grup PT Syukur Bersaudara. Foto: dokumentasi PT Syukur Bersaudara.',
    mediaWidth: 1200,
    mediaHeight: 900,
  },
  fleet: {
    title: `${stats.total} kapal,`,
    titleAccent: 'dalam satu koordinasi operasional.',
    intro:
      'Armada charter tongkang dan tugboat kami terdiri dari lima jenis kapal. Seluruh unit milik perusahaan dan perawatannya ditangani galangan grup.',
    unitLabel: 'unit',
    closing:
      'Armada kami melayani pengiriman kargo curah, charter tongkang dan tugboat, angkutan penumpang, serta angkutan barang pada rute Samarinda ke Parepare. Kebutuhan jenis dan jumlah unit dibahas saat diskusi.',
  },
  services: {
    title: 'Layanan pelayaran,',
    titleAccent: 'didukung galangan kapal grup.',
    intro:
      'Kami menyediakan layanan charter tongkang dan tugboat, angkutan batu bara dan kargo curah, kapal penumpang, keagenan kapal, serta dukungan operasional pelabuhan. Perawatan armada ditangani galangan kapal grup.',
    mediaSrc: '/images/hero.webp',
    mediaAlt: 'Kapal penumpang PT Bunga Teratai berlayar menuju Parepare didampingi tugboat',
    mediaCaption: 'Kapal penumpang PT Bunga Teratai bertolak dari Parepare. Foto: Tribun Parepare.',
    insetSrc: '/images/boarding.webp',
    insetAlt: 'Penumpang naik ke kapal penumpang PT Bunga Teratai di Pelabuhan Samarinda',
  },
  steps: {
    title: 'Alur permintaan charter,',
    titleAccent: 'dari kebutuhan hingga operasi.',
    intro: 'Setiap permintaan charter tongkang, tugboat, dan angkutan kargo curah mengikuti empat tahap berikut.',
    cta: 'Sampaikan kebutuhan charter',
  },
  context: {
    title: 'Kondisi Sungai Mahakam,',
    titleAccent: 'menentukan jadwal keberangkatan.',
    body1:
      'Sungai Mahakam merupakan jalur utama angkutan batu bara dari pedalaman Kalimantan Timur menuju pelabuhan. Arus, pasang surut, dan pendangkalan di muara memengaruhi waktu keberangkatan.',
    body2:
      'Operasi kami mencakup Samarinda dan alur Sungai Mahakam. Waktu keberangkatan mengikuti kondisi air. Perawatan armada dilakukan di galangan kapal grup di Samarinda.',
    statValue: '±200',
    statLabel: 'pergerakan kapal per hari di Sungai Mahakam',
    statSource: 'Sumber: Kaltim Kece, September 2025.',
  },
  clients: {
    title: 'Dipercaya oleh',
    titleAccent: 'pengirim batu bara dan perusahaan logistik.',
    intro: 'Perusahaan berikut tercatat dalam kontrak dan pengiriman armada kami.',
  },
  contact: {
    title: 'Hubungi kami untuk',
    titleAccent: 'kebutuhan pengiriman.',
    intro:
      'Sampaikan kebutuhan charter tongkang, tugboat, angkutan batu bara, kapal penumpang, atau keagenan kapal. Kantor pusat kami di Samarinda dan kantor cabang di Parepare. Pilih topik di bawah. WhatsApp terbuka berisi pesan yang sudah kami siapkan. Pesan dapat diubah sebelum dikirim. Tidak ada data yang dikirim atau disimpan di situs ini.',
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
    tagline: 'Perusahaan pelayaran di Samarinda sejak 1994. Charter tongkang dan tugboat, angkutan batu bara dan kargo curah, kapal penumpang, keagenan kapal, dan galangan kapal.',
    navLabel: 'Navigasi',
    contactLabel: 'Kontak',
    legalLabel: 'Legalitas',
    credit: 'Kredit foto tercantum pada keterangan gambar.',
  },
} as const
