# Desain: Company Profile PT Bunga Teratai

Status: arah visual mengikuti referensi deck `C:\Users\Shifted\Downloads\9de20e659cbaea92c767bb601fc0a5c8.jpg` ("Corporate Business Presentation"), dengan section disesuaikan dengan konten PT Bunga Teratai. Stack mengikuti `D:\ICHSAN\Prototype\compro-sb`.
Tanggal: 2026-12-27.

## Ringkasan

Situs company profile satu halaman untuk PT Bunga Teratai, Samarinda. Menggantikan domain lama `bungaterataigroup.com` yang sudah mati. Fokus: meyakinkan klien charter B2B bahwa perusahaan punya armada nyata, pengalaman sejak 1994, dan layanan yang bisa langsung dihubungi lewat WhatsApp.

Situs statis murni, bahasa Indonesia, tanpa backend dan tanpa input pengunjung.

## Masalah dan peluang

- Tidak ada kehadiran web aktif. Kompetitor sekelas memakai template sederhana.
- Aset kuat belum tergarap: 39 kapal nyata, Sungai Mahakam, tugboat dan tongkang batu bara, kapal Ro-Ro penumpang.
- Nama "Bunga Teratai" dipakai banyak entitas lain. Situs wajib menyebut lokasi Samarinda dan entitas PT Bunga Teratai.
- Ada pemberitaan insiden KM Prince Soya dan review negatif di Google Maps. Copy tidak boleh mengklaim keselamatan berlebihan.

## Audiens dan tujuan

- Primer: klien charter B2B dan calon klien B2B (tambang, logistik, perdagangan batu bara dan curah).
- Sekunder: mitra galangan, kandidat kerja, penumpang yang mencari informasi rute.
- Tujuan utama: pengunjung memahami kapasitas armada dan membuka WhatsApp dengan template permintaan penawaran.
- Ukuran sukses: halaman armada dilihat, filter armada dipakai, tombol WhatsApp diklik.

## Non-goals

- Tanpa backend, database, admin, login, atau form.
- Tanpa booking tiket atau jadwal penumpang.
- Tanpa versi Inggris di rilis pertama.
- Tanpa testimoni.
- Tanpa angka keuangan.
- Tanpa klaim sertifikasi yang belum diverifikasi.

## Pendekatan yang dipertimbangkan

- A. Slide-deck web (dipilih). Bahasa visual deck presentasi korporat: kartu slide membulat, navy dan merah, lingkaran angka, ghost word, tombol pill. "Wah" dari komposisi dan tipografi, tetap ringan.
- B. Cinematic scroll video. Hero video drone Mahakam. Dampak filmis, tapi biaya produksi naik dan mobile berat.
- C. Hybrid 3D interaktif. Paling dekat ke situs maritim Awwwards. Ukuran 5 sampai 10 MB, keluar dari syarat ringan. Ditolak.

## Arah desain

Reading this as: B2B charter company profile for mining and logistics buyers, dalam bahasa visual corporate presentation deck (kartu slide putih dan navy di atas kanvas paper), dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- ENERGY 2: percaya diri, tidak kalem, tidak liar.
- RHYTHM 3: tiap section punya komposisi sendiri: kartu putih, kartu navy, panel navy di dalam kartu putih, pita marquee, dan penutup dengan lingkaran merah.
- MOTION 2: reveal headline dan angka, marquee nama armada, hover baris armada. Tanpa koreografi berat.

Referensi utama (wajib diikuti bahasa visualnya):

- `C:\Users\Shifted\Downloads\9de20e659cbaea92c767bb601fc0a5c8.jpg`: deck "Corporate Business Presentation". Ciri yang diambil: latar white/paper dengan kartu membulat besar, bidang navy gelap, bidang merah/coral solid dan setengah lingkaran, kartu angka dengan lingkaran berwarna, proses bernomor di lingkaran navy dengan garis merah putus-putus, judul uppercase tebal dengan kata aksen merah, ghost word raksasa di belakang judul, tombol pill, lingkaran merah berisi panah, foto berbentuk lengkung/arch, panel penutup navy berbentuk kapsul dengan latar merah.

Referensi pendukung: Terminal Industries, SeaHawk Maritime, Olympic Subsea, Oris Maritime (Awwwards), syukurbersaudara.id dan compro-sb (kesinambungan warna dan stack dengan grup).

## Token warna

Definisi di `@theme` pada `src/index.css`.

| Token Tailwind | Nilai | Pakai | Kontras |
|---|---|---|---|
| `--color-navy-950` | `#07101f` | Kartu navy, footer, lingkaran angka | - |
| `--color-navy-900` | `#0f172a` | Teks utama, kartu navy bagian dalam | 16,8:1 dengan paper |
| `--color-navy-800` | `#1e293b` | Bidang daratan di peta SVG | - |
| `--color-paper` | `#f3f0ea` | Latar kanvas halaman, panel hero | - |
| `--color-paper-raised` | `#faf8f4` | Baris armada terbuka, kartu inner | - |
| `--color-white` | `#ffffff` | Kartu slide putih, teks di atas merah/navy | - |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang | 6,7:1 di paper |
| `--color-steel-300` | `#cbd5e1` | Teks sekunder di latar navy | di atas 10:1 di navy |
| `--color-steel-200` | `#e2e8f0` | Pendukung | - |
| `--color-brand` | `#f40001` | Kata aksen judul besar (min 24px), angka besar, garis, ikon di dalam lingkaran merah, bentuk dekoratif (lingkaran, blob) | 3,8:1 di paper, 4,4:1 di navy |
| `--color-brand-strong` | `#c50000` | Tombol utama, teks kecil dan link di latar terang, lingkaran statistik merah (dengan teks putih), badge angka di latar navy | 5,5:1 di paper, 6,2:1 di putih |
| `--color-brand-dark` | `#9c0000` | Hover tombol merah | 7,7:1 di paper |
| `--color-brand-soft` | `#fff1f1` | Latar pill tipe kapal, hover nav, blob lembut | - |
| `--color-red-on-dark` | `#ff9b9b` | Teks kecil merah di latar navy | 9,5:1 di navy |
| `--color-line` | `rgba(7,16,31,0.14)` | Garis pemisah di terang | - |
| `--color-line-dark` | `rgba(243,240,234,0.18)` | Garis pemisah di gelap | - |
| `--shadow-card` | `0 30px 80px -48px rgba(7,16,31,.45), 0 8px 24px -16px rgba(7,16,31,.18)` | Bayangan kartu slide | - |

Aturan:

- `#f40001` tidak pernah untuk teks kecil di latar terang. Teks putih di atas merah memakai `brand-strong` (6,2:1). Teks putih di atas `brand` hanya boleh untuk elemen dekoratif tanpa teks kecil.
- Tombol utama: latar `brand-strong`, teks putih, pill. Hover `brand-dark`.
- Lingkaran statistik selang-seling `navy-950` dan `brand-strong`, teks putih/paper.
- Blob dekoratif solid merah tidak boleh berada di belakang teks kecil. Bila bertabrakan dengan teks, sembunyikan di mobile atau pindahkan ke area kosong/tertutup kartu opaque.
- Fokus keyboard: outline 2px solid `brand-strong` di latar terang, `red-on-dark` di latar gelap lewat kelas `on-dark`, offset 2px.
- Tanpa warna di luar token di atas.

## Tipografi

Plus Jakarta Sans untuk display dan body, JetBrains Mono untuk label data dan angka kecil. Keduanya variable font self-host lewat `@fontsource-variable`.

- Display H1: Plus Jakarta Sans, weight 800, uppercase, letter-spacing -0.04em, `clamp(2.5rem, 6.4vw, 5.4rem)`, line-height 0.93. Kata aksen baris kedua `brand`.
- H2 section: weight 800, uppercase, letter-spacing -0.035em, `clamp(2rem, 4.8vw, 4rem)`, line-height 0.98. Baris aksen `brand`.
- H3: weight 700, `clamp(1.15rem, 2vw, 1.5rem)`.
- Body: 15 sampai 17px, line-height 1.6 sampai 1.7, maksimal 62ch.
- Label data: JetBrains Mono, 11 sampai 13px, weight 500, disertai titik merah 8px di kicker section.
- Ghost word: Plus Jakarta Sans weight 800, uppercase, ukuran `clamp(4.5rem, 15vw, 12rem)`, warna `navy-900/5` di kartu putih dan `paper/5` di kartu navy, `aria-hidden="true"`, di belakang judul.
- Nama kapal ditulis uppercase karena nama properti kapal.

## Tata letak dan bentuk

- Kanvas halaman `--color-paper`. Konten dalam `.shell` maksimal 1320px dengan gutter `clamp(20px, 4vw, 48px)`.
- Setiap section adalah kartu slide di dalam shell dengan jarak vertikal `py-5 md:py-6`, sudut `2.5rem`, dan `--shadow-card`. Varian: `.card-slide` (putih) dan `.card-dark` (navy-950). Hero memakai kartu sendiri dengan foto di kiri dan panel paper di kanan.
- Radius: kartu `2rem` sampai `2.5rem`, panel kapsul `3.5rem`, tombol/pill/badge/lingkaran `rounded-full`, baris armada `1.4rem`, foto about arch `rounded-t-[7rem] rounded-b-[2rem]`.
- Motif berulang: lingkaran merah dekoratif di sudut kartu, blob `brand-soft`, lingkaran/ring navy, nomor di dalam lingkaran, panah di dalam lingkaran merah (`.arrow-dot`), garis pemisah 1px, dashed line merah pada alur charter.
- Tombol: pill, tinggi minimal 48px, teks 15px weight 600. Varian utama (merah solid), sekunder (outline navy di putih), terbalik (outline paper di navy; hover paper).
- Navbar: sticky, putih, border bawah 1px, tinggi 64px mobile dan 76px desktop. Wordmark teks "Bunga Teratai" dengan titik merah di kiri. Link nav berbentuk pill hover `brand-soft`. CTA pill merah. Tanpa logo vektor sampai klien memberi file resmi.
- Tanpa ikon dekoratif. Ikon Lucide hanya untuk menu mobile, WhatsApp, chevron expand, dan panah tautan luar.
- Footer: navy-950 dengan sudut atas `2.5rem`, blob dekoratif tipis, tiga blok (identitas, navigasi, alamat dan kanal terverifikasi).
- Tanpa gradient dekoratif, glassmorphism, atau grid background.

## Struktur halaman (satu halaman, anchor)

Navbar berisi: Beranda (`#beranda`), Layanan (`#layanan`), Armada (`#armada`), Rute (`#rute`), Tentang (`#tentang`), Kontak (`#kontak`), plus CTA "Minta penawaran" ke WhatsApp template default. Jika nomor WhatsApp belum terverifikasi, CTA diarahkan ke `#kontak`.

### Hero `#beranda` (kartu cover)

- Kartu membulat `2.5rem`: kiri foto KM Prince Soya memenuhi tinggi kolom (min 260px mobile, 680px desktop) dengan chip kredit putih di bawah; kanan panel paper dengan sudut kiri atas `3.5rem` di desktop, lingkaran merah di kanan atas (disembunyikan di bawah 640px), dan blob `brand-soft` di kiri bawah.
- H1 uppercase dua baris, baris kedua `brand`. Kicker mono bertitik merah, garis merah, paragraf singkat, CTA pill merah "Minta penawaran" dan pill outline "Lihat armada" dengan panah dalam lingkaran merah.

### StatsStrip (kartu putih)

- Kartu putih, heading center dengan ghost word `ANGKA`.
- Enam lingkaran selang-seling navy dan merah: total kapal, tugboat, tongkang, kapal penumpang, SPOB, tahun berdiri. Angka besar di dalam lingkaran, label mono di bawahnya (`<dt>` sebelum `<dd>`, urutan visual dibalik dengan `flex-col-reverse`). Angka dari `getFleetStats()`.

### Layanan `#layanan` (kartu putih)

- Kartu putih, ghost word `LAYANAN`, judul dua warna.
- Empat layanan dalam grid 2 kolom. Tiap item: lingkaran merah `.arrow-dot` berisi chevron navy, nomor mono, judul bold, deskripsi. Tautan galangan dengan panah luar. Layanan belum terverifikasi tidak dirender.

### Alur charter (kartu navy)

- Kartu navy (`card-dark`) dengan ghost word `ALUR`.
- Empat langkah: lingkaran navy-900 berbingkai kertas dengan nomor merah besar, dihubungkan garis merah putus-putus di desktop. Judul paper, deskripsi steel-300.
- CTA pill merah "Kirim kebutuhan charter".

### Armada `#armada` (kartu putih)

- Kartu putih, ghost word `ARMADA`, judul dari `getFleetStats()`.
- Marquee nama armada di dalam pita navy `rounded-[2rem]`, titik merah di antara nama, jeda saat hover, berhenti saat reduced motion.
- Filter pill: Semua, Tugboat, Tongkang, Kapal penumpang, SPOB. Tombol asli dengan `aria-pressed`, state React, tanpa URL query. Label jumlah `aria-live`.
- Daftar armada: tiap kapal satu baris kartu `rounded-[1.4rem]` berborder dengan `<details>`. Ringkasan desktop: nama kapital, pill tipe (latar `brand-soft`, teks `brand-strong`), GT, tahun, daya, chevron. Isi terbuka: Jenis, Dibuat, Mesin, Daya. Tongkang berdaya "Tidak bermesin".
- Catatan dimensi menyusul setelah verifikasi. Tanpa kolom pencarian.

### Rute `#rute` (kartu navy)

- Kartu navy dengan ghost word `RUTE`.
- Peta SVG di dalam panel `rounded-[2rem]` bg navy-900 border `line-dark`; daratan navy-800, rute merah putus-putus dari Samarinda ke delapan pelabuhan, label mono steel-300.
- Daftar sembilan pelabuhan sebagai pill baris navy-900 dengan lingkaran nomor merah. Catatan peta ilustrasi.

### Klien (kartu putih dengan panel navy)

- Kartu putih berisi panel navy membulat di kiri (ghost word `KLIEN`, lingkaran merah di sudut) dan lima baris klien di kanan: kartu paper `rounded-[1.4rem]` dengan lingkaran nomor merah. Tanpa logo, tanpa kutipan, tanpa testimoni.

### Tentang `#tentang` (kartu putih)

- Kartu putih dua kolom, ghost word `TENTANG`. Kiri: judul dua warna, dua paragraf, foto `boarding.webp` berbentuk arch (`rounded-t-[7rem] rounded-b-[2rem]`, tinggi 300 sampai 380px) dengan caption kredit.
- Kanan: panel paper `rounded-[2rem]` berisi tonggak 1994 dengan angka merah besar, bar navy, titik merah. Di bawahnya kartu navy `rounded-[2rem]` untuk grup PT Syukur Bersaudara dengan tautan pill outline dan panah luar.
- Garis waktu hanya entri terverifikasi.

### Kontak `#kontak` (kartu putih dengan lingkaran merah)

- Kartu putih `rounded-[2.5rem]`, ghost word `KONTAK`, lingkaran merah solid besar di kanan bawah (tertutup kartu alamat opaque), blob `brand-soft` di kiri atas.
- Kiri: panel navy kapsul (`rounded-[2.5rem]` mobile, `3.5rem` desktop) berisi label mono dan lima pill WhatsApp per kebutuhan. Tanpa form. Teks menjelaskan tidak ada data yang dikirim atau disimpan.
- Kanan: kartu alamat paper `rounded-[2.5rem]` berisi alamat resmi dan tautan nomor WhatsApp besar warna `brand-strong`. Telepon/email hanya tampil bila terverifikasi.
- Bila nomor WhatsApp belum terverifikasi, tombol tidak dirender; tampil teks arahan.

### Footer

- Navy-950, sudut atas `2.5rem`, blob dekoratif. Tiga blok: identitas, navigasi, alamat dan WhatsApp. Baris hak cipta di bawah garis.

## Penutupan input

- Tanpa form, input, textarea, select, atau contenteditable.
- Tanpa fetch, XHR, API, cookie, storage, atau analytics.
- Template WhatsApp tetap di kode, bukan dari ketikan pengunjung.
- `waLink(number, message)` menyusun `https://wa.me/<digit>?text=<encoded>`.
- Semua tautan keluar memakai `target="_blank" rel="noopener noreferrer"`.

## Motion

Semua animasi opsional dan tidak boleh menyembunyikan konten.

- Reveal headline dan angka saat masuk viewport lewat komponen `Reveal` (IntersectionObserver) dan CSS transition. Section lain tampil langsung. Saat `prefers-reduced-motion: reduce`, langsung tampil tanpa transisi. Saat print, reveal dipaksa terlihat.
- Foto hero: skala halus 1.04 ke 1 saat load.
- Marquee: 40 detik linear, pause saat hover atau fokus, `animation: none` saat reduced motion.
- Baris armada: hover border navy, latar paper, chevron berputar saat terbuka.
- Tanpa fade-up pada semua elemen.

## SEO dan aksesibilitas

- `index.html`: title, description, canonical (aktif setelah domain final), OG dan Twitter card, JSON-LD `Organization` hanya dengan field terverifikasi.
- Satu h1, heading tidak melompati level, landmark header, nav, main, footer.
- Skip link ke `#main-content` jalan pada Tab pertama.
- Menu mobile: `aria-controls="mobile-menu"`, `aria-expanded`, Escape menutup dan mengembalikan fokus ke tombol, klik tautan menutup menu.
- Gambar wajib `width`, `height`, `alt`. Teks alternatif menjelaskan isi foto.
- Semua target sentuh minimal 44px (QA memeriksa minimal 40px di desktop dan mobile).
- `<noscript>` berisi nama perusahaan, alamat, dan tautan WhatsApp.
- Ghost word dan bentuk dekoratif selalu `aria-hidden="true"` atau `pointer-events-none`.

## Anggaran performa

- Muatan awal maksimal 1,5 MB.
- Hero WebP maksimal 250 KB.
- JS total maksimal 90 KB gzip (baseline React 19 ikut dihitung).
- CSS maksimal 30 KB gzip.
- Font total maksimal 200 KB.
- LCP di bawah 2,5 detik pada 4G.
- CLS di bawah 0,05.
- Target Lighthouse mobile minimal 90 untuk semua kategori.
- Angka di atas diverifikasi dengan pengukuran (`npm run qa` dan Lighthouse manual), bukan diklaim.

## Teknis

- Vite 8, React 19, TypeScript 7, Tailwind CSS v4.
- `src/App.tsx` menyusun Navbar, section, Footer. Tiap section dibungkus kartu slide di dalam `.shell`.
- Data lokal: `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`.
- `src/data/fleet.ts` mengekspor `fleet` dan `getFleetStats(fleet)`.
- `src/data/content.ts` menurunkan angka pada copy dari `getFleetStats(fleet)`.
- `src/data/whatsapp.ts` mengekspor `whatsappNumber` (`6281258070694`), `templates` per kebutuhan, `needOptions`, dan `waLink(number, message)`.
- Kelas utilitas visual di `src/index.css`: `.card-slide`, `.card-dark`, `.ghost-word`, `.arrow-dot`, `.rule-red`, `.nav-link`, `.btn-primary`, `.btn-secondary`, `.btn-inverse`.
- `scripts/fetch-assets.mjs` mengunduh kandidat foto, mengonversi ke WebP, dan membuat favicon serta ikon dari inisial teks.
- `scripts/build-og.mjs` merender `public/og-image.jpg` 1200x630. Perlu dijalankan ulang bila copy/layout OG berubah.
- `scripts/qa.mjs` berjalan dengan Chrome lokal lewat `playwright-core`.
- Deploy: `npm run build` menghasilkan `dist/` statis. Cloudflare Pages, Vercel, Netlify, atau GitHub Pages. Semua path aset absolut dari root.

## Batasan konten

Lihat `docs/CONTENT.md`. Ringkas: tanpa testimoni, lima klien terverifikasi, 39 kapal dari PDF, tanpa data keuangan, tanpa klaim belum terverifikasi.

## Pertanyaan terbuka untuk klien

1. Telepon resmi, email, dan jam kerja.
2. Dimensi dan kapasitas muatan tiap tongkang, serta mesin KM Tata Armada 01 dan TB Syukur 82.
3. Konfirmasi jumlah karyawan, sertifikasi, dan tahun PT Syukur Bersaudara (sumber berbeda: 2002 dan 2004).
4. Logo vektor dan foto asli beresolusi tinggi.
5. Izin tertulis pemakaian foto pihak ketiga atau foto pengganti.
6. Domain resmi dan alamat email bisnis.
7. Konfirmasi layanan yang benar-benar ditawarkan (charter, jasa tunda, angkutan curah).
