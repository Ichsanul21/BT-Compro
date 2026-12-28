# PT Bunga Teratai Company Profile

Situs company profile statis satu halaman untuk **PT Bunga Teratai**, pelayaran dan charter tongkang serta tugboat di Samarinda, Kalimantan Timur.

- Stack mengikuti `D:\ICHSAN\Prototype\compro-sb`: Vite 8, React 19, TypeScript 7, Tailwind CSS v4.
- Font: Plus Jakarta Sans dan JetBrains Mono, self-host lewat `@fontsource-variable`.
- Tanpa backend. Tanpa database. Tanpa input pengunjung.
- Kontak utama lewat tautan WhatsApp dengan template tetap, ditambah telepon dan email kantor dari Company Profile BT.

## Menjalankan

Butuh Node.js 22.18+ (dipakai `scripts/check-data.ts` dengan type stripping bawaan Node).

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # tsc --noEmit && vite build ke dist/
npm run preview      # pratinjau hasil build di http://localhost:4173
npm run check:data   # cek data armada, template WhatsApp, guardrail konten
npm run assets       # unduh ulang foto kandidat + WebP + ikon
npm run og           # render ulang public/og-image.jpg (butuh dev server di 5173)
npm run qa           # cek otomatis Playwright (butuh dev server di 5173)
```

`npm run qa` memakai Chrome lokal di `C:/Program Files/Google/Chrome/Application/chrome.exe`. Ubah lewat environment variable `CHROME_PATH` bila berbeda. `BASE_URL` default `http://127.0.0.1:5173`, bisa diarahkan ke preview `http://127.0.0.1:4173`.

## Struktur

```text
public/
  images/                 hero.webp, boarding.webp (WebP hasil script)
  favicon.png, apple-touch-icon.png, icon-512.png
  og-image.jpg            Open Graph 1200x630
  robots.txt
scripts/
  fetch-assets.mjs        unduh foto kandidat + konversi WebP + ikon inisial
  build-og.mjs            generator og-image.jpg
  qa.mjs                  pemeriksaan kualitas Playwright
  check-data.ts           pemeriksaan data dan guardrail konten
src/
  data/
    content.ts            profil, alamat, layanan, klien, riwayat, copy
    fleet.ts              39 kapal + filterFleet + getFleetStats
    whatsapp.ts           nomor, template, waLink, whatsappHref
  components/             Navbar, Footer, Reveal, Media, SectionHeading, Transition, WhatsAppButton
  sections/               Hero, StatsStrip, About, Fleet, Services, CharterSteps, Context, Clients, Contact
  index.css               token Tailwind @theme, font, base, animasi, reduced-motion
  App.tsx  main.tsx
index.html                meta, OG, JSON-LD Organization
CREDITS.md                kredit dan status lisensi foto
docs/                     DESIGN.md, CONTENT.md, ASSETS.md, PLAN.md
```

## Mengubah konten

- Data perusahaan, alamat kantor pusat dan cabang, telepon, email, layanan, klien, visi misi, dan copy ada di `src/data/content.ts`.
- Data 39 kapal ada di `src/data/fleet.ts` mengikuti kategori Company Profile BT. Statistik dan rentang tahun per jenis dihitung dari data itu lewat `getFleetStats()` dan `fleetGroups`; tidak ditulis manual di komponen.
- Section armada hanya menampilkan ringkasan jenis dan jumlah kapal (tugboat 18, tongkang 18, kapal penumpang 1, kapal kargo 1, kapal tanki 1). Nama dan spesifikasi per kapal tidak ditampilkan di halaman.
- Urutan section mengikuti cerita: hero, pita angka, tentang, armada, layanan, cara kerja, konteks Sungai Mahakam, klien, kontak. Navbar pill krem fixed yang mengecil saat halaman digulir.
- Arah visual Opsi 2 ("Arus Mahakam"): palet cherry `#9A0002`, cherry-dark `#7A0002`, punchy `#DD3A44`, lemonade `#FFB3B1`, cream `#F8F8FF`. Latar semua section cream hampir putih; teks hitam ink `#141414` dan ink-soft `#52525B`; merah hanya untuk highlight (angka, aksen judul, tombol, titik) dan wave transisi. Font Plus Jakarta Sans semua (heading semibold, mixed-case) dan JetBrains Mono untuk label.
- Transisi dinamis: `src/components/Transition.tsx` dengan 4 varian (ribbons, sweep, dip, scallop) dan 2-4 layer wave dari palet yang bergerak pelan (`wave-drift` horizontal), dipasang bergantian di bawah tiap section. Wave diperpanjang melewati tepi bawah section agar tidak ada garis sambungan.
- Foto hero `tug.webp` dengan overlay krem lembut, gambar digeser ke kanan agar kapal terlihat, tanpa caption pill. Foto tentang `tug-docking.webp`, layanan `hero.webp` + lingkaran `boarding.webp`, kolom foto layanan sticky mengikuti scroll.
- Kontak: topik WhatsApp dalam satu tombol accordion yang bisa dibuka/tutup (`aria-expanded`, `aria-controls`).
- Nomor WhatsApp dan template ada di `src/data/whatsapp.ts`. Salinan resmi template dan status data ada di `docs/CONTENT.md`.
- Setelah mengubah data: `npm run check:data`, `npm run build`, lalu `npm run qa` dengan dev server berjalan.
- Jangan menambah data yang berstatus belum terverifikasi di `docs/CONTENT.md`. Tanpa testimoni, tanpa angka keuangan. Data PMDN, INSA, DOC, dan SMC mengikuti Company Profile BT yang tercatat di `docs/CONTENT.md`.

## Tanpa input pengunjung

- Tidak ada elemen `<form>`, `<input>`, `<textarea>`, `<select>`, atau `contenteditable`.
- Tidak ada `fetch`, XHR, cookie, `localStorage`, `sessionStorage`, atau analytics.
- Satu-satunya aksi keluar adalah anchor `https://wa.me/6281258070694?text=<template>` dengan `target="_blank"` dan `rel="noopener noreferrer"`.
- Nomor atau template kosong (`whatsappNumber = null`) membuat tombol WhatsApp tidak dirender. CTA header jatuh ke `#kontak`.
- `scripts/qa.mjs` memeriksa semua aturan ini di browser sungguhan.

## Foto dan kredit

- `npm run assets` mengunduh foto kandidat dari `scripts/fetch-assets.mjs`, mengonversi ke WebP, dan membuat ikon inisial "BT" sementara.
- Semua file di `public/images/` wajib tercatat di `CREDITS.md` beserta sumber, fotografer atau penerbit, dan status lisensi.
- Foto saat ini berstatus `pending` (dari pemberitaan media). Wajib diganti dengan foto berizin atau kiriman klien sebelum produksi.
- Logo resmi belum ada. Wordmark memakai teks "Bunga Teratai" dan favicon inisial, bukan logo final.

## Hasil pengukuran

Diukur 2026-12-27 pada build produksi lokal (`npm run preview`) dengan Lighthouse, form factor mobile, Chrome headless. Run terakhir diambil setelah redesign mengikuti referensi deck:

| Metrik | Hasil |
|---|---|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |
| LCP | 2,0 detik |
| CLS | 0,009 |
| TBT | 109 ms |
| Transfer halaman | 329 KiB |

Ukuran build (gzip untuk teks): JS 77,4 KB, CSS 12,1 KB, font 138,3 KB, hero tug.webp 141 KB (versi 900px 74 KB). Semua di bawah anggaran `docs/DESIGN.md`. Ini pengukuran lab lokal, bukan data lapangan.

## Deploy

`npm run build` menghasilkan situs statis di `dist/`. Cocok untuk Cloudflare Pages, Vercel, Netlify, GitHub Pages, atau hosting statis lain. Semua aset memakai path absolut dari root (`/images/...`).

Sebelum deploy produksi, isi domain final di `index.html` (canonical masih dikomentari, `og:image` masih path relatif) lalu build ulang.

## Checklist rilis

- [ ] Ganti kedua foto `pending` dengan foto berizin tertulis atau kiriman klien, perbarui `CREDITS.md`, jalankan `npm run build`.
- [ ] Konfirmasi logo vektor resmi. Bila ada, ganti wordmark dan ikon inisial.
- [ ] Verifikasi ulang nomor WhatsApp `6281258070694`, telepon, email, dan template di `src/data/whatsapp.ts`.
- [ ] Tambahkan canonical dan URL absolut OG image setelah domain final ditentukan.
- [ ] Bila tayang sementara sebagai prototipe, pertimbangkan `noindex` sampai foto berlisensi siap.
- [ ] Jalankan `npm run check:data`, `npm run build`, `npm run qa`.
- [ ] Catat Lighthouse terbaru di README bila ada perubahan besar.
