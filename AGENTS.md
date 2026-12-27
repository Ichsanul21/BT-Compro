# AGENTS.md

Panduan kerja untuk AI coding agent di repo ini. Baca semua dokumen di bawah sebelum menyentuh kode.

## Dokumen proyek

1. `docs/DESIGN.md`: arah desain, token, tipografi, section, anggaran performa.
2. `docs/CONTENT.md`: data terverifikasi, data yang belum boleh tayang, sumber.
3. `docs/ASSETS.md`: aset gambar, sumber, status lisensi.
4. `docs/PLAN.md`: rencana implementasi per tugas. Kerjakan berurutan.

## Proyek

Company profile satu halaman untuk PT Bunga Teratai, perusahaan pelayaran dan charter tongkang/tugboat di Samarinda, Kalimantan Timur.

Audiens utama: klien charter B2B dan calon klien B2B (tambang, logistik, perdagangan batu bara dan curah). Bukan situs tiket penumpang.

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
- Nama kapal per unit (TB Syukur, BG Syukur, KM Prince Soya, KM Tata Armada, SPOB Bunga Teratai) dilarang muncul di halaman, termasuk di alt dan caption foto. `src/data/fleet.ts` tetap menyimpan 39 kapal untuk menghitung statistik dan rentang tahun.
- Semua data ada di file lokal: `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`. Tidak ada data dari server.
- Semua angka armada berasal dari `src/data/fleet.ts` (sumber: `list kapal.pdf`). Jangan hardcode angka di komponen.
- Jangan mengarang statistik, sertifikasi, testimoni, nama klien, nomor telepon, atau nomor WhatsApp. Nomor WhatsApp resmi dari pemilik proyek: +62 812-5807-0694 (`6281258070694`).
- Tanpa section testimoni.
- Daftar klien hanya lima nama terverifikasi di `docs/CONTENT.md`. Badranaya dan Kaltaqa dilarang.
- Jangan pakai data keuangan dari presentasi internal bank di SlideShare.
- Data belum terverifikasi (254 karyawan, sertifikasi, telepon, WhatsApp, email, dimensi tongkang, mesin KM Tata Armada 01, tahun galangan) tidak boleh tayang. Telepon dan WhatsApp tampil hanya jika ditandai verified di data.
- Alamat resmi: Jl. Mulawarman No. 023, Kel. Pelabuhan, Kec. Samarinda Kota, Samarinda, Kalimantan Timur 75242. Jangan pakai Jl. Nahkoda No. 35 sebagai alamat utama.

### Copy

- Bahasa Indonesia saja. Tanpa versi Inggris di versi ini.
- Tanpa em dash di seluruh teks.
- Nada korporat dan manusiawi: informatif, tenang, spesifik. Tanpa hard-selling, tanpa slogan, tanpa metafora, tanpa kalimat iklan. Tulis seperti staf perusahaan menjelaskan layanan kepada calon klien.
- CTA spesifik: "Minta penawaran", "Lihat armada", "Kirim kebutuhan charter". Bukan "Learn more", "Get started", "Explore".
- Tanpa buzzword: seamless, revolutionary, cutting-edge, next-generation, powerful, effortless.
- Tanpa klaim keselamatan berlebihan. Tidak ada kata "aman tanpa risiko".
- Nama kapal ditulis sesuai data: `TB Syukur 01`, `BG Syukur 03`, `KM Prince Soya`, `SPOB Bunga Teratai`.

### Desain

- Ini situs web sungguhan bergaya editorial industrial, bukan presentasi atau tumpukan kartu slide. DNA visual dari deck referensi `C:\Users\Shifted\Downloads\9de20e659cbaea92c767bb601fc0a5c8.jpg` dipakai sebagai aksen: palet navy dan merah, judul uppercase tebal dengan kata aksen merah, foto berbentuk arch, lencana lingkaran, tombol pill, dan lingkaran nomor langkah. Detail di `docs/DESIGN.md`.
- Section mengalir full-bleed dengan latar bergantian: paper, navy, putih, merah. Tanpa ghost word, tanpa kartu slide membulat raksasa, tanpa kicker eyebrow di atas judul.
- Token warna hanya dari `docs/DESIGN.md`, didefinisikan di `@theme` `src/index.css`.
- `#f40001` (`brand`) untuk teks besar minimal 24px, angka besar, garis, ikon di lingkaran merah, dan bentuk dekoratif. Bukan untuk teks kecil di latar terang.
- `#c50000` (`brand-strong`) untuk teks kecil, link, tombol, dan latar section kontak. `#ff9b9b` untuk teks kecil merah di latar gelap.
- Tanpa WebGL, 3D, video autoplay, atau library animasi.
- Radius: pill untuk tombol dan label; panel dan foto `1.5rem` sampai `2rem`; foto arch `rounded-t-[11rem]`. Tanpa bayangan berlapis; hanya `var(--shadow-panel)` untuk kartu alamat di section kontak.
- Navbar fixed di atas. Saat halaman di posisi paling atas: full-width putih tanpa border, tinggi 64px mobile dan 80px desktop, konten dalam max-w 1280px. Setelah scroll lebih dari 24px: menyusut jadi pill mengambang (`rounded-full`, tinggi 64px, lebar maksimal 1040px, latar putih, tanpa border, hanya shadow lembut). Logo memakai ikon `/icon-512.png` 40px. Elemen bar wajib punya atribut `data-navbar`.
- Section armada hanya ringkasan jenis dan jumlah kapal (tugboat 18, tongkang 18, kapal penumpang 2, SPOB 1) beserta peran tiap jenis. Nama dan spesifikasi per kapal tidak boleh tampil di halaman.
- Urutan section dan cerita: hero (asal-usul), pita angka, tentang (perusahaan dan galangan grup), armada (komposisi), layanan (yang dikerjakan), alur charter (cara kerja), konteks Sungai Mahakam (alasan di balik cara kerja), klien, kontak. Tidak ada peta rute, ticker nama kapal, atau daftar kapal memanjang.
- Blob merah solid tidak boleh berada di belakang teks kecil. Pastikan kontras tetap lolos AA dan cek dengan Lighthouse.
- Tanpa font di luar Plus Jakarta Sans dan JetBrains Mono.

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
- Tanpa logo vektor resmi: pakai wordmark teks "Bunga Teratai". Jangan generate logo. Favicon boleh berupa inisial teks sebagai placeholder.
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
