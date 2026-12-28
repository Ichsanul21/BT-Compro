# AGENTS.md

Panduan kerja untuk AI coding agent di repo ini. Baca semua dokumen di bawah sebelum menyentuh kode.

## Dokumen proyek

1. `docs/DESIGN.md`: arah desain, token, tipografi, section, anggaran performa.
2. `docs/CONTENT.md`: data terverifikasi, data yang belum boleh tayang, sumber.
3. `docs/ASSETS.md`: aset gambar, sumber, status lisensi.
4. `docs/PLAN.md`: rencana implementasi per tugas. Kerjakan berurutan.

## Proyek

Company profile satu halaman untuk PT Bunga Teratai, perusahaan pelayaran dan charter tongkang/tugboat di Samarinda, Kalimantan Timur.

Audiens utama: klien charter B2B dan calon klien B2B (tambang, logistik, perdagangan batu bara dan kargo curah). Bukan situs tiket penumpang.

Tujuan: calon klien bisa menilai kapasitas armada, layanan, dan langsung menghubungi lewat WhatsApp dalam dua klik.

## Stack dan batasan

Sama dengan proyek `D:\ICHSAN\Prototype\compro-sb`.

- Vite 8, React 19, TypeScript 7 (`tsc --noEmit && vite build`).
- Tailwind CSS v4 lewat `@tailwindcss/vite`. Token di blok `@theme` dalam `src/index.css`.
- Font `@fontsource-variable/plus-jakarta-sans` dan `@fontsource-variable/jetbrains-mono`, self-host.
- `lucide-react` hanya untuk ikon fungsional. Tanpa ikon dekoratif.
- `sharp` untuk konversi gambar, `playwright-core` untuk QA.
- Node 20.19+ (disarankan 22 LTS).
- Situs statis satu halaman ber-anchor. Tanpa backend, tanpa PHP, tanpa Laravel, tanpa Astro, tanpa router.

## Perintah

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # tsc --noEmit && vite build ke dist/
npm run preview      # pratinjau hasil build
npm run assets       # unduh kandidat foto dan konversi WebP ke public/images/
npm run og           # render ulang public/og-image.jpg (butuh dev server)
npm run qa           # cek otomatis dengan Chrome lokal (butuh dev server di 5173)
npm run check:data   # cek data armada dan fungsi WhatsApp dengan Node 22
```

## Aturan keras

### Data dan konten

- Hanya tayangkan fakta dari `docs/CONTENT.md` yang berstatus TERVERIFIKASI.
- Nama kapal per unit (TB Syukur, BG Syukur, KM Prince Soya, KM Tata Armada, KMT Bunga Teratai) dilarang muncul di halaman, termasuk di alt dan caption foto. `src/data/fleet.ts` tetap menyimpan 39 kapal untuk menghitung statistik dan rentang tahun.
- Semua data ada di file lokal: `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`. Tidak ada data dari server.
- Semua angka armada berasal dari `src/data/fleet.ts` (sumber: `list kapal.pdf`). Jangan hardcode angka di komponen.
- Jangan mengarang statistik, sertifikasi, testimoni, nama klien, nomor telepon, atau nomor WhatsApp. Nomor WhatsApp resmi dari pemilik proyek: +62 812-5807-0694 (`6281258070694`).
- Tanpa section testimoni.
- Daftar klien hanya lima nama terverifikasi di `docs/CONTENT.md`. Badranaya dan Kaltaqa dilarang.
- Jangan pakai data keuangan dari presentasi internal bank di SlideShare.
- Data belum terverifikasi (254 karyawan, dimensi tongkang, mesin KM Tata Armada 01, tahun galangan) tidak boleh tayang. Telepon, email, dan WhatsApp tampil sesuai `docs/CONTENT.md` berstatus verified.
- Alamat resmi mengikuti Company Profile BT: Jl. Mulawarman No. 23, Kel. Pelabuhan, Kec. Samarinda Kota, Samarinda, Kalimantan Timur 75112. Kantor cabang: Jl. Dg. Parani No. 27, Kota Parepare, Sulawesi Selatan. Jangan pakai Jl. Nahkoda No. 35 sebagai alamat utama.

### Copy

- Bahasa Indonesia saja. Tanpa versi Inggris di versi ini.
- Tanpa em dash di seluruh teks.
- Nada korporat dan manusiawi: informatif, tenang, spesifik. Tanpa hard-selling, tanpa slogan, tanpa metafora, tanpa kalimat iklan. Tulis seperti staf perusahaan menjelaskan layanan kepada calon klien.
- CTA spesifik: "Minta penawaran", "Lihat armada", "Kirim kebutuhan charter". Bukan "Learn more", "Get started", "Explore".
- Tanpa buzzword: seamless, revolutionary, cutting-edge, next-generation, powerful, effortless.
- Tanpa klaim keselamatan berlebihan. Tidak ada kata "aman tanpa risiko".
- Nama kapal ditulis sesuai data: `TB Syukur 01`, `BG Syukur 03`, `KM Prince Soya`, `KMT Bunga Teratai`.

### Desain

- Opsi 2 "Arus Mahakam": terang, bersih, dinamis. Palet hanya cherry `#9A0002`, cherry-dark `#7A0002`, punchy `#DD3A44`, lemonade `#FFB3B1`, cream `#F8F8FF`. Latar section cream hampir putih; teks hitam ink `#141414` dan ink-soft `#52525B`; merah hanya untuk highlight (angka, aksen judul, tombol, titik, garis) dan wave transisi, bukan latar section penuh. Tanpa warna di luar palet.
- Font hanya Plus Jakarta Sans (heading semibold, tracking rapat, mixed-case, bukan uppercase/bold/condensed) dan JetBrains Mono untuk label kecil. Tanpa Barlow Condensed.
- Transisi antar-section wajib memakai `src/components/Transition.tsx`: varian `ribbons`, `sweep`, `dip`, `scallop`, dipilih bergantian; layer wave berwarna merah dan beranimasi horizontal pelan (`wave-drift`), berhenti di reduced motion. Tanpa garis tipis di sambungan.
- Bentuk dinamis: wave berlapis merah di bawah tiap section, foto bermasker lengkung asimetris, foto lingkaran bertumpuk, angka besar melayang bertingkat, tombol pill. Kolom foto layanan sticky mengikuti scroll. Tanpa kartu kotak.
- Navbar: pill cream mengambang (`rounded-full`, bg cream, shadow lembut, `data-navbar`), mengecil dari 72px/1280px ke 64px/1180px saat scroll. Teks cherry, CTA pill cherry.
- Section armada hanya jenis dan jumlah kapal (18 tugboat, 18 tongkang, 1 kapal penumpang, 1 kapal kargo, 1 kapal tanki) plus peran singkat. Tidak ada nama per kapal, HP, GT, dimensi, atau tahun.
- Hero: foto `tug.webp` digeser ke kanan agar kapal terlihat jelas, overlay krem lembut, tanpa caption pill. Kontak: satu tombol accordion untuk membuka lima topik WhatsApp (`aria-expanded`, `aria-controls`).
- Foto hero `tug.webp`, tentang `tug-docking.webp`, layanan `hero.webp` + lingkaran `boarding.webp`. Urutan section: hero, pita angka, tentang, armada, layanan, cara kerja, konteks Mahakam, klien, kontak, footer.
- Copywriting storytelling, korporat dan manusiawi. Kontras AA, fokus keyboard, reduced motion, input lockdown tetap berlaku.

### Penutupan input

Situs frontend murni. Tidak ada input pengunjung atau admin.

- Dilarang elemen `<form>`, `<input>`, `<textarea>`, `<select>`, `contenteditable`, atau field apa pun.
- Dilarang `fetch`, `XMLHttpRequest`, WebSocket, atau request jaringan lain ke API. Hanya aset statis situs.
- Dilarang cookie, `localStorage`, `sessionStorage`, `indexedDB`, analytics, atau pelacak.
- Dilarang backend, serverless function, API route, atau database.
- Satu-satunya aksi keluar adalah anchor WhatsApp lewat `waLink(number, message)`:
  - `https://wa.me/<digit nomor>?text=<encodeURIComponent(pesan)>`
  - `target="_blank"` dan `rel="noopener noreferrer"`
  - pesan berasal dari template tetap di `src/data/whatsapp.ts`, bukan dari ketikan pengunjung.
- Nomor WhatsApp terverifikasi: `6281258070694`. Template pesan ada di `src/data/whatsapp.ts`, salinan resmi di `docs/CONTENT.md`. Jika nomor berubah menjadi `null`, tombol WhatsApp tidak dirender. Jangan buat tautan `href="#"` atau tombol mati.

### Performa dan aksesibilitas

- Muatan awal maksimal 1,5 MB. Hero maksimal 250 KB. JS total maksimal 90 KB gzip. CSS maksimal 30 KB gzip. Font total maksimal 200 KB.
- Hero adalah `<img>` di HTML dengan `fetchpriority="high"`, `width`, `height`, `alt`, tanpa `loading="lazy"`.
- Konten dirender React. Sertakan pesan `<noscript>` berisi nama perusahaan dan alamat.
- Semua animasi memakai `Reveal` atau CSS dan wajib nonaktif di `prefers-reduced-motion: reduce`. Konten tidak boleh tetap transparan saat reduced motion.
- Semua kontrol bisa diakses keyboard, target sentuh minimal 44px, fokus terlihat.
- Satu `<h1>` per halaman, heading tidak melompati level. Landmark `header`, `nav`, `main`, `footer`. Skip link ke `#main-content` bekerja pada Tab pertama.
- Menu mobile: tombol dengan `aria-controls="mobile-menu"` dan `aria-expanded`; Escape menutup; klik tautan menutup.
- Tanpa klaim skor Lighthouse atau angka performa tanpa hasil pengukuran.

### Aset

- Hanya foto kapal milik PT Bunga Teratai atau yang menampilkan kapal PT Bunga Teratai.
- Foto disimpan di `public/images/` dalam WebP, diunduh lewat `scripts/fetch-assets.mjs`.
- Setiap file gambar di `public/images/` wajib punya baris di `CREDITS.md`: file lokal, sumber, fotografer atau penerbit, status lisensi (`cleared`, `pending`, `placeholder`).
- Status `pending` hanya untuk prototipe. Sebelum produksi, ganti dengan foto berizin atau foto kiriman klien. QA memeriksa semua gambar terdaftar di `CREDITS.md`.
- Logo memakai berkas resmi dari pemilik proyek: `logo-mark.png` di navbar dan footer, `logo-bt.png` untuk OG/logo lengkap, serta `favicon.png`, `apple-touch-icon.png`, dan `icon-512.png` untuk ikon tab/aplikasi. Teks "Bunga Teratai" tetap terpisah di samping logo.
- Jangan pakai foto insiden kebakaran atau berita kecelakaan.
- Tanpa foto kapal perusahaan lain sebagai gambar utama. Bagian tanpa foto memakai blok placeholder berlabel.

## Struktur file

```
Compro-BT/
  index.html                  head, meta, JSON-LD, preload hero
  package.json
  vite.config.ts
  tsconfig.json
  README.md  CREDITS.md
  docs/
  public/
    images/                   hasil WebP script
    favicon.png apple-touch-icon.png icon-512.png og-image.jpg
  scripts/
    fetch-assets.mjs          unduh kandidat foto dan konversi WebP
    build-og.mjs              generator OG image
    qa.mjs                    pemeriksaan kualitas Playwright
  src/
    main.tsx  App.tsx
    index.css                 token Tailwind v4, font, base, animasi
    data/
      content.ts              profil, alamat, klien, layanan, riwayat
      fleet.ts                39 kapal + statistik turunan
      whatsapp.ts             nomor, template, waLink()
    components/               Navbar, Footer, Reveal, Media, WhatsAppButton, SectionHeading
    sections/                 Hero, Stats, Services, Fleet, RouteMap, CharterSteps, Clients, About, Contact
```

## Alur kerja

- Kerjakan `docs/PLAN.md` berurutan. Tandai checkbox setelah verifikasi lulus.
- Jalankan `npm run build` dan `npm run qa` (dengan dev server berjalan) sebelum menyatakan tugas selesai.
- Commit kecil per tugas setelah lulus.
- Jangan menyimpan rahasia atau kunci API. Proyek ini tidak membutuhkan file `.env`.
