# Company Profile PT Bunga Teratai Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Situs company profile statis satu halaman untuk PT Bunga Teratai yang menampilkan 39 kapal asli, layanan charter B2B, dan menghubungkan pengunjung ke WhatsApp lewat template tetap, tanpa input pengunjung dan tanpa backend.

**Architecture:** Vite + React 19 + TypeScript + Tailwind CSS v4, satu halaman ber-anchor (`#beranda`, `#layanan`, `#armada`, `#rute`, `#tentang`, `#kontak`). Semua data di file lokal `src/data`. Satu-satunya aksi keluar adalah tautan `wa.me` yang dirakit fungsi murni `waLink`. Tidak ada form, API, cookie, atau storage.

**Tech Stack:** Vite 8, React 19, TypeScript 7, Tailwind CSS v4 lewat `@tailwindcss/vite`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`, `lucide-react`, `sharp`, `playwright-core`.

**Spec:** `docs/DESIGN.md` (dibaca bersama `docs/CONTENT.md` dan `docs/ASSETS.md`)

## Global Constraints

- Hanya tayangkan fakta berstatus TERVERIFIKASI di `docs/CONTENT.md`. Tanpa testimoni, tanpa data keuangan, tanpa klaim sertifikasi, karyawan, atau sertifikat.
- Daftar klien hanya lima nama di `docs/CONTENT.md`. Badranaya dan Kaltaqa dilarang.
- Angka armada selalu dari `src/data/fleet.ts`: 39 kapal, 18 tugboat, 18 tongkang, 2 kapal penumpang, 1 SPOB, tahun 1994 sampai 2025.
- Token warna hanya dari `docs/DESIGN.md` di blok `@theme` `src/index.css`. `brand` `#f40001` hanya teks minimal 24px, angka besar, garis, marquee. `brand-strong` `#c50000` untuk teks kecil dan tombol di latar terang. Radius 0. Tanpa gradient dekoratif, glow, glass, grid background, atau bayangan berlapis.
- Font hanya Plus Jakarta Sans dan JetBrains Mono. Bahasa Indonesia saja di rilis ini.
- Tanpa elemen `<form>`, `<input>`, `<textarea>`, `<select>`, `contenteditable`. Tanpa `fetch`, XHR, cookie, `localStorage`, `sessionStorage`, `indexedDB`, analytics, atau backend.
- WhatsApp hanya lewat `waLink(number, message)` dengan template tetap. Nomor resmi terverifikasi ada di `docs/CONTENT.md`. Jika suatu saat nomor kosong (`null`), jangan render tautan WA dan jangan pakai `href="#"`.
- Semua tautan keluar `target="_blank" rel="noopener noreferrer"`.
- Tanpa em dash di teks situs dan dokumen. Tanpa buzzword.
- Muatan awal maksimal 1,5 MB. Hero maksimal 250 KB. JS total maksimal 90 KB gzip. CSS maksimal 30 KB gzip. Font maksimal 200 KB.
- Setiap tugas selesai dengan `npm run build`, `npm run check:data`, `npm run qa` (dev server di 5173) lulus, lalu commit.

## Review Focus

1. Mode `prefers-reduced-motion: reduce`: semua konten terlihat, tidak ada elemen transparan tertinggal, marquee berhenti.
2. Tautan WhatsApp: semua `wa.me` cocok format, pesan ter-encode dari template tetap, buka tab baru dengan `rel` aman; tidak ada `href="#"` atau tombol mati.
3. Isi `document` saat runtime: tidak ada elemen input, tidak ada request ke luar aset statis, tidak ada cookie atau storage, filter armada tidak menulis ke URL.
4. Data terlarang tidak bocor ke DOM: Badranaya, Kaltaqa, testimoni, angka 254, ISM, ISO, jasa tunda, tahun 1970, 1982, 2002, 2004.
5. Layar 320px dan 390px: daftar 39 kapal, tombol filter, dan nama kapal panjang tidak overflow; menu mobile buka/tutup dengan Escape dan menutup saat tautan dipilih.

---

### Task 1: Scaffold proyek Vite React TypeScript Tailwind

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx` (stub), `src/index.css` (minimal), `.gitignore`, `README.md`

**Interfaces:**
- `package.json` meniru `D:\ICHSAN\Prototype\compro-sb`: `"type": "module"`, engines `node >=22.18.0` (untuk `node scripts/check-data.ts`), dependency `react ^19.3.1`, `react-dom ^19.3.1`, `@fontsource-variable/plus-jakarta-sans ^5.3.1`, `@fontsource-variable/jetbrains-mono ^5.3.1`, `lucide-react ^1.92.0`, `tailwindcss ^4.3.5`, `@tailwindcss/vite ^4.3.5`; devDependency `typescript ~7.0.2`, `vite ^8.4.3`, `@vitejs/plugin-react ^6.3.1`, `@types/react ^19.3.4`, `@types/react-dom ^19.3.0`, `sharp ^0.35.6`, `playwright-core ^1.66.0`.
- Script: `"dev": "vite"`, `"build": "tsc --noEmit && vite build"`, `"preview": "vite preview"`, `"assets": "node scripts/fetch-assets.mjs"`, `"og": "node scripts/build-og.mjs"`, `"qa": "node scripts/qa.mjs"`, `"check:data": "node scripts/check-data.ts"`.
- `vite.config.ts`: `defineConfig({ plugins: [react(), tailwindcss()] })`.
- `tsconfig.json` sama dengan compro-sb: target ES2022, JSX react-jsx, strict, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `types: ["vite/client"]`, `include: ["src"]`.
- `index.html`: `lang="id"`, viewport tanpa `user-scalable=no`, title "PT Bunga Teratai | Charter Tongkang dan Tugboat Samarinda", meta description, theme-color `#07101f`, OG/Twitter dasar dengan `/og-image.jpg` 1200x630, JSON-LD `Organization` hanya field terverifikasi (nama, foundingDate 1994, alamat Mulawarman, areaServed Indonesia), preload hero bila sudah ada, `<div id="root">`, `<noscript>` berisi nama dan alamat, script `/src/main.tsx`. Canonical ditulis sebagai komentar sampai domain final.

- [x] Jalankan `git init` di root.
- [x] Tulis file konfigurasi, `index.html`, `src/main.tsx`, stub `App.tsx` minimal, `src/index.css` dengan `@import "tailwindcss";`, `.gitignore` (node_modules, dist, .asset-cache, test-results, playwright-report), README berisi perintah dan catatan domain.
- [x] `npm install`, `npm run check:data` belum ada (lewati), `npm run build` lulus dan menghasilkan `dist/index.html`.
- [x] Commit: `chore: scaffold vite react tailwind project`.

### Task 2: Data armada, konten, WhatsApp, dan pemeriksa data

**Files:**
- Create: `src/data/fleet.ts`, `src/data/whatsapp.ts`, `src/data/content.ts`, `scripts/check-data.ts`

**Interfaces:**

`src/data/fleet.ts`:
```ts
export type VesselType = 'tugboat' | 'barge' | 'passenger' | 'spob'
export type FleetCategory = VesselType | 'all'
export interface Vessel {
  name: string
  type: VesselType
  gt: number
  year: number
  builtIn: string
  engine: string | null
  power: string | null
}
export const fleet: readonly Vessel[] // 39 entri dari docs/CONTENT.md
export interface FleetStats {
  total: number; tugboats: number; barges: number; passenger: number; spob: number
  tugEngineHpMin: number; tugEngineHpMax: number
  bargeGtMin: number; bargeGtMax: number; builtFrom: number; builtTo: number
}
export function filterFleet(vessels: readonly Vessel[], category: FleetCategory): Vessel[]
export function getFleetStats(vessels: readonly Vessel[] = fleet): FleetStats
```

`src/data/whatsapp.ts`:
```ts
export type NeedKey = 'default' | 'charter-tug' | 'charter-barge' | 'bulk' | 'passenger' | 'shipyard'
export const whatsappNumber: string | null = '6281258070694' // dari docs/CONTENT.md, terverifikasi pemilik proyek
export const templates: Record<NeedKey, string> // teks persis tabel Template WhatsApp di docs/CONTENT.md, tanpa em dash
export const needOptions: readonly { key: Exclude<NeedKey, 'default'>; label: string }[]
export function waLink(number: string, message: string): string // validasi /^\d{8,15}$/, lempar Error bila gagal, hasil https://wa.me/<number>?text=<encodeURIComponent(message)>
export function whatsappHref(key: NeedKey): string | null // null bila whatsappNumber null
```

`src/data/content.ts`:
- `company` (legalName, shortName, foundedYear 1994, address { street, district, city, region, postalCode }, coordinates).
- `services`: 6 terverifikasi (charter tongkang dan tugboat, angkutan batu bara dan kargo curah, kapal penumpang Samarinda sampai Parepare, galangan PT Syukur Bersaudara, keagenan kapal, dukungan operasional pelabuhan), tanpa jasa tunda.
- `clients`: 5 nama dari `docs/CONTENT.md`, tanpa Badranaya dan Kaltaqa.
- `history`: hanya entri 1994.
- `regions`: 9 nama pelabuhan dari `docs/CONTENT.md`.
- `charterSteps`: 4 langkah alur charter.
- `navItems`: `beranda`, `layanan`, `armada`, `rute`, `tentang`, `kontak`.
- `shipyard`: `{ name: 'PT Syukur Bersaudara', url: 'https://syukurbersaudara.id/' }`.

`scripts/check-data.ts` (jalan dengan type stripping bawaan Node 22, tanpa dependency tambahan):
- `fleet.length === 39`; hitungan 18/18/2/1; nama unik; `engine === null` hanya `TB Syukur 82` dan `KM Tata Armada 01`; `power === null` hanya `KM Tata Armada 01`.
- `getFleetStats()` sama dengan `{ total: 39, tugboats: 18, barges: 18, passenger: 2, spob: 1, tugEngineHpMin: 829, tugEngineHpMax: 1100, bargeGtMin: 3099, bargeGtMax: 3379, builtFrom: 1994, builtTo: 2025 }`.
- `filterFleet(fleet, 'passenger').map(v => v.name)` sama dengan `['KM Prince Soya', 'KM Tata Armada 01']`; `spob` hanya `SPOB Bunga Teratai`.
- `waLink('6281234567890', 'Halo dunia & tes')` sama dengan `'https://wa.me/6281234567890?text=Halo%20dunia%20%26%20tes'`; nomor `abc` melempar Error.
- Semua `templates` tidak kosong, tidak mengandung `—`, dan sama persis dengan tabel di `docs/CONTENT.md`; `whatsappNumber === '6281258070694'`; `needOptions` punya 5 key; `whatsappHref('default')` diawali `'https://wa.me/6281258070694?text='`; `waLink('6281258070694', templates.default)` tidak memuat spasi atau karakter mentah yang belum ter-encode.
- `services.length === 4`, `clients.length === 5`, `history.length === 1` dengan periode 1994; nama klien dan semua teks content tidak memuat `Badranaya`, `Kaltaqa`, `testimoni`, `254`, `ISM`, `ISO`, `jasa tunda`.

- [x] Tulis `scripts/check-data.ts` lebih dulu, jalankan `npm run check:data`, pastikan gagal karena modul data belum ada.
- [x] Implementasi `fleet.ts` (data persis tabel `docs/CONTENT.md`), `whatsapp.ts`, `content.ts` sampai `npm run check:data` lulus.
- [x] Jalankan `npm run build` dan `npm run check:data`.
- [x] Commit: `feat: add fleet, whatsapp templates, and content data`.

### Task 3: Tema Tailwind v4, Reveal, Navbar, Footer

**Files:**
- Create: `src/index.css` (penuh), `src/components/Reveal.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/SectionHeading.tsx`, `src/components/WhatsAppButton.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- `index.css`: impor kedua font, `@import "tailwindcss";`, blok `@theme` berisi semua token `docs/DESIGN.md` (`--color-navy-950`, `--color-navy-900`, `--color-navy-800`, `--color-paper`, `--color-paper-raised`, `--color-steel-600`, `--color-steel-300`, `--color-steel-200`, `--color-brand`, `--color-brand-strong`, `--color-brand-dark`, `--color-brand-soft`, `--color-red-on-dark`, `--color-line`, `--color-line-dark`, `--font-sans`, `--font-mono`), base (`body` bg paper, warna navy-900, font sans, `scroll-behavior: smooth`), `:focus-visible`, kelas `.reveal`/`.is-visible` dengan `prefers-reduced-motion` memaksa `opacity: 1; transform: none; transition: none`, kelas `.marquee` dengan `animation: marquee 40s linear infinite`, pause di hover/focus-within, `animation: none` di reduced motion, kelas `.rule-red`.
- `Reveal.tsx`: props `{ children: ReactNode; className?: string; delay?: number }`. IntersectionObserver menambah `is-visible`, fallback langsung visible bila observer tidak ada. Pola sama dengan compro-sb.
- `Navbar.tsx`: header sticky, wordmark teks "Bunga Teratai" + "Samarinda" (anchor `#beranda`), nav anchor `navItems`, CTA `WhatsAppButton variant="nav" label="Minta penawaran" fallbackHref="#kontak"`. Mobile: `button` dengan `aria-controls="mobile-menu"` dan `aria-expanded`, ikon `Menu`/`X` dari `lucide-react` (`aria-hidden`). Panel `#mobile-menu` menutup saat Escape, saat tautan diklik, dan mengembalikan fokus ke tombol. Saat tertutup panel `hidden`. Target minimal 44px.
- `Footer.tsx`: tiga blok (identitas, nav anchor, alamat resmi + kanal terverifikasi), baris kredit foto dan tahun berjalan.
- `SectionHeading.tsx`: props `{ id?: string; kicker?: string; title: string; intro?: string; tone?: 'light' | 'dark' }`, merender label mono (bukan badge), `h2`, paragraf pengantar.
- `WhatsAppButton.tsx`: props `{ need?: NeedKey; label: string; variant: 'primary' | 'secondary' | 'inverse'; fallbackHref?: string; className?: string }`. Memanggil `whatsappHref(need)`. Bila tidak null: `<a href target="_blank" rel="noopener noreferrer">` dengan ikon `MessageCircle` `aria-hidden`. Bila null dan `fallbackHref` ada: anchor ke fallback. Bila null tanpa fallback: return `null`. Tidak pernah merender `href="#"`.
- `App.tsx`: skip link ke `#main-content` (sr-only sampai fokus), `Navbar`, `<main id="main-content">` dengan section sementara ber-id `beranda`, `layanan`, `armada`, `rute`, `tentang`, `kontak` berisi heading, `Footer`.

- [x] Implementasi `index.css`, `Reveal`, `SectionHeading`, `WhatsAppButton`, `Navbar`, `Footer`, susun `App.tsx`.
- [x] `npm run build` lulus. Jalankan `npm run dev` lalu cek manual Tab pertama fokus ke skip link, Enter pindah ke `#main-content`, menu mobile buka tutup.
- [x] Commit: `feat: add theme, reveal, navbar, footer, and whatsapp button`.

### Task 4: Pipeline aset gambar, favicon, CREDITS

**Files:**
- Create: `scripts/fetch-assets.mjs`, `CREDITS.md`, `public/images/` (hasil), favicon dan ikon
- Modify: `docs/ASSETS.md` bila ada perubahan sumber, `index.html` preload hero

**Interfaces:**
- `scripts/fetch-assets.mjs` meniru `compro-sb`: array `photos` berisi `{ name, url, width, quality, credit, license, sourceUrl }`. Unduh ke `.asset-cache/`, konversi dengan `sharp` ke `public/images/<name>.webp`, resize tanpa memperbesar, WebP quality 76 sampai 82. Gagal satu foto: lanjutkan foto lain dan laporkan, exit 0 hanya jika minimal hero berhasil; jangan pernah mengunduh foto kapal perusahaan lain.
- Kandidat awal dari `docs/ASSETS.md`: `prince-soya-radar` (URL langsung Radar Media), `prince-soya-2013` (URL langsung Tempo), `tb-syukur-28-iki` (bila URL gambar bisa diambil), `prince-soya-mudik` dan `prince-soya-parepare` (cari URL gambar dari halaman artikel saat implementasi). Semua berstatus `pending`.
- Favicon: inisial "BT" teks pada latar navy-950, huruf paper; `sharp` membuat `public/favicon.png` 64, `apple-touch-icon.png` 180, `icon-512.png` 512.
- `CREDITS.md`: tabel semua file di `public/images/` dan ikon, kolom file, subjek, sumber, kredit, status lisensi (`pending` semua untuk foto internet), plus bagian font dan ikon. Setiap file gambar yang dihasilkan script wajib tercantum.

- [x] Tulis `scripts/fetch-assets.mjs` dan `CREDITS.md`.
- [x] Jalankan `npm run assets`, periksa `public/images/*.webp` ada dan ukurannya. Hero (foto terbaik yang tersedia, sementara `prince-soya-radar`) harus ≤ 250 KB; turunkan quality atau width bila lebih.
- [x] Tambahkan `<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high">` di `index.html` bila hero sudah ada.
- [x] Commit: `chore: add asset pipeline, icons, and credits`.

### Task 5: Hero, Stats, Media

**Files:**
- Create: `src/components/Media.tsx`, `src/components/Stats.tsx`, `src/sections/Hero.tsx`, `src/sections/StatsStrip.tsx`
- Modify: `src/App.tsx`, `src/data/content.ts` (copy hero)

**Interfaces:**
- `Media.tsx`: props `{ src: string; alt: string; width: number; height: number; priority?: boolean; className?: string; caption?: string }`. Render `<img>` dengan atribut dimensi, `loading={priority ? 'eager' : 'lazy'}`, `fetchPriority={priority ? 'high' : undefined}`, `decoding="async"` untuk non-hero. State `failed` dari `onError` mengganti gambar dengan blok placeholder `[FOTO: {alt}]` berasio sama (role `img`, `aria-label`), jadi file yang belum ada tidak tampil pecah. Caption kredit kecil di bawah bila ada.
- `Hero.tsx`: `<section id="beranda">`, h1 dari copy, satu frasa ditekankan `text-brand` hanya untuk kata besar, subjudul, dua CTA (`WhatsAppButton need="default" label="Minta penawaran"`, anchor "Lihat armada" ke `#armada`), `Media priority` foto hero. Background paper, garis `.rule-red`.
- `StatsStrip.tsx`: memanggil `getFleetStats(fleet)`, menampilkan `39`, `18`, `18`, `2`, `1`, dan `1994` dengan angka besar Plus Jakarta Sans dan label mono kecil. Angka berasal dari fungsi, bukan literal.

- [x] Implementasi `Media`, `StatsStrip`, `Hero`, sambungkan di `App.tsx`.
- [x] `npm run build`, cek di dev server tampilan 1440 dan 390.
- [x] Commit: `feat: add hero, stats, and media component`.

### Task 6: Layanan, alur charter, klien

**Files:**
- Create: `src/sections/Services.tsx`, `src/sections/CharterSteps.tsx`, `src/sections/Clients.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- `Services.tsx`: `<section id="layanan">`, memetakan `services` (4 item) sebagai daftar berbaris bernomor mono, bukan kartu ikon. Tautan galangan ke `shipyard.url` dengan `target="_blank" rel="noopener noreferrer"` dan ikon `ArrowUpRight` `aria-hidden` bila dipakai.
- `CharterSteps.tsx`: memetakan `charterSteps` (4 langkah), nomor besar, ditutup CTA `WhatsAppButton need="default" label="Kirim kebutuhan charter"`.
- `Clients.tsx`: memetakan `clients`, nama teks, tanpa logo dan tanpa kutipan.

- [x] Implementasi ketiga section dan urutkan di `App.tsx`: setelah StatsStrip, `Services`, `CharterSteps`, `Clients`.
- [x] `npm run build`, cek teks "Jasa tunda" tidak muncul.
- [x] Commit: `feat: add services, charter steps, and clients sections`.

### Task 7: Armada dengan filter dan marquee

**Files:**
- Create: `src/sections/Fleet.tsx`, `src/sections/FleetMarquee.tsx`, `src/components/FleetFilter.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- `FleetMarquee.tsx`: daftar nama kapal berjalan dengan kelas `.marquee`, salinan kedua `aria-hidden="true"`, nama berasal dari `fleet`.
- `FleetFilter.tsx`: tombol `Semua`, `Tugboat`, `Tongkang`, `Kapal penumpang`, `SPOB`; props `{ value: FleetCategory; onChange: (v: FleetCategory) => void; counts: Record<FleetCategory, number> }`. Setiap tombol `type="button"`, `aria-pressed={value === key}`, minimal 44px, label menyertakan jumlah.
- `Fleet.tsx`: state `category: FleetCategory` default `'all'`. Daftar memakai `filterFleet(fleet, category)`. Tiap kapal ditampilkan sebagai baris dengan nama (uppercase untuk nama kapal), jenis, GT, tahun, mesin, daya. Baris memakai `<details>` dengan `<summary>` untuk spesifikasi lengkap. Hitungan tampil di heading memakai `getFleetStats(fleet)`. Tidak ada kolom pencarian. Layout mobile bertumpuk, desktop grid baris.

- [x] Implementasi `FleetMarquee`, `FleetFilter`, `Fleet`, sambungkan di `App.tsx` sebagai `<section id="armada">`.
- [x] `npm run build`, cek filter 5 kategori dan semua 39 kapal tampil.
- [x] Commit: `feat: add fleet section with filter and marquee`.

### Task 8: Rute, Tentang, Kontak, Footer aktif

**Files:**
- Create: `src/sections/RouteMap.tsx`, `src/sections/About.tsx`, `src/sections/Contact.tsx`
- Modify: `src/App.tsx`, `src/components/Footer.tsx`

**Interfaces:**
- `RouteMap.tsx`: `<section id="rute">`, SVG inline (viewBox kira-kira 1000x520) dengan garis rute dari Samarinda ke pelabuhan di `regions`, titik dan label. Tanpa peta tangkapan layar. Teks catatan bahwa peta ilustrasi wilayah.
- `About.tsx`: `<section id="tentang">`, narasi singkat, timeline memetakan `history` (hanya 1994), blok grup dengan tautan `shipyard.url`, `target="_blank" rel="noopener noreferrer"`.
- `Contact.tsx`: `<section id="kontak">`, alamat dari `company.address`, tombol WhatsApp untuk semua `needOptions` lewat `WhatsAppButton need={key} label={label} variant="secondary"`. Bila `whatsappHref` null semua, tampilkan paragraf arahan kontak tanpa tombol. Telepon atau email hanya tampil bila field terverifikasi di `content.ts` (saat ini tidak ada).

- [x] Implementasi keempat bagian, urutkan: Hero, StatsStrip, Services, CharterSteps, Fleet, RouteMap, Clients, About, Contact, Footer.
- [x] `npm run build`, cek anchor semua section dan tautan eksternal.
- [x] Commit: `feat: add route map, about, contact, and footer`.

### Task 9: QA otomatis Playwright

**Files:**
- Create: `scripts/qa.mjs`

**Interfaces:**
- Mengikuti pola `compro-sb/scripts/qa.mjs`: Chrome lokal lewat `CHROME_PATH` default `C:/Program Files/Google/Chrome/Application/chrome.exe`, `BASE_URL` default `http://127.0.0.1:5173`, kumpulkan `issues` dan `info`, exit code 1 bila ada issue.
- Cek wajib:
  - Struktur: satu `h1`, heading tidak melompati level, semua anchor `#...` punya target, `section[id]` mencakup 6 id, tidak ada tautan tanpa nama aksesibel, semua `img` punya `alt`, `width`, `height`, gambar terdekode, tautan eksternal `target="_blank"` dan `rel` memuat `noopener`.
  - Penutupan input: nol elemen `form, input, textarea, select, [contenteditable]`; tidak ada request non-aset setelah load (abaikan WebSocket HMR same-origin); `document.cookie === ''`; `localStorage.length === 0`; `sessionStorage.length === 0`; tidak ada `href="#"`.
  - WhatsApp: ada minimal 7 tautan `a[href^="https://wa.me/"]`; semua cocok `^https://wa\.me/6281258070694\?text=.+`; `text` ter-decode sama persis dengan salah satu template di `docs/CONTENT.md`; CTA header "Minta penawaran" memakai template `default`; tidak ada `wa.me` dengan query kosong; tidak ada `href="#"`.
  - Data terlarang: `document.body.innerText` tidak memuat `—`, `Badranaya`, `Kaltaqa`, `testimoni`, `254`, `ISM`, `ISO`, `Jasa tunda`, `2002`, `2004`, `1970`, `1982`.
  - Statistik: teks angka 39, 18, 18, 2, 1, 1994 tampil di strip.
  - Filter: awal 39 baris kapal; klik Tugboat 18, Tongkang 18, Kapal penumpang 2, SPOB 1, Semua 39; `aria-pressed` hanya satu true; bisa dioperasikan keyboard Enter dan Space.
  - Desktop 1440: anchor scroll tidak tertutup navbar sticky; skip link fokus pertama dan pindah ke `#main-content`.
  - Mobile 390 dan 320: menu buka, Escape menutup, tautan menutup menu, tidak overflow horizontal, target sentuh minimal 40px tinggi.
  - Reduced motion: `.reveal` opacity 1 dan marquee `animationName === 'none'`.
  - Aset: setiap file di `public/images/` tercantum di `CREDITS.md`; `public/images/hero.webp` ada dan ≤ 256000 byte; jalankan pemeriksaan ukuran `dist` bila folder ada: total JS gzip ≤ 92160 byte, CSS gzip ≤ 30720 byte, total woff2 ≤ 204800 byte.
  - Console error, pageerror, response ≥ 400, dan requestfailed tercatat sebagai issue.

- [x] Tulis `scripts/qa.mjs`.
- [x] Jalankan `npm run build`, `npm run preview` atau `npm run dev` di terminal terpisah, lalu `npm run qa`. Perbaiki semua issue sampai `QA PASSED`.
- [x] Commit: `test: add automated qa checks`.

### Task 10: README, audit performa manual, dan checklist rilis

**Files:**
- Modify: `README.md`, `docs/CONTENT.md` (status data bila ada konfirmasi), `CREDITS.md`

**Interfaces:**
- `README.md`: cara menjalankan, struktur folder, cara mengubah data (`src/data`), cara mengisi nomor WhatsApp dan template, cara menambah foto (`fetch-assets.mjs` + `CREDITS.md`), catatan tanpa backend/input, script npm, catatan Chrome path untuk QA, deploy statis `dist/`, checklist rilis.

- [x] Jalankan `npm run build`, `npm run check:data`, `npm run qa` dan catat hasil nyata.
- [x] Jalankan Lighthouse mobile manual terhadap `npm run preview` untuk beranda dan catat skor nyata di README. Jangan tulis target sebagai hasil.
- [x] Tulis checklist rilis: ganti foto `pending` dengan foto berizin atau kiriman klien; verifikasi ulang nomor WhatsApp dan template; konfirmasi telepon, email, logo; tambahkan canonical setelah domain final; set `noindex` sementara bila masih prototipe.
- [x] Commit: `docs: add readme, release checklist, and measured performance notes`.

## Catatan ketergantungan data

- Nomor WhatsApp sudah terisi: `6281258070694` (dari pemilik proyek). Template di `src/data/whatsapp.ts` memakai tabel Template WhatsApp di `docs/CONTENT.md`.
- Foto kandidat berstatus `pending`. Prototipe memakainya dengan kredit. Produksi wajib mengganti dengan foto berizin atau kiriman klien sebelum go-live.
- Setelah data klien masuk, perbarui `docs/CONTENT.md`, `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`, `CREDITS.md`, lalu jalankan ulang semua verifikasi.
