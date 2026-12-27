# Desain: Company Profile PT Bunga Teratai

Status: situs web editorial industrial dengan DNA visual dari deck referensi `C:\Users\Shifted\Downloads\9de20e659cbaea92c767bb601fc0a5c8.jpg`. Referensi dipakai untuk palet, tipografi, dan aksen bentuk, bukan untuk meniru tata letak slide. Stack mengikuti `D:\ICHSAN\Prototype\compro-sb`.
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
- Ukuran sukses: daftar armada dibuka dan digulir, filter armada dipakai, tombol WhatsApp diklik.

## Non-goals

- Tanpa backend, database, admin, login, atau form.
- Tanpa booking tiket atau jadwal penumpang.
- Tanpa versi Inggris di rilis pertama.
- Tanpa testimoni.
- Tanpa angka keuangan.
- Tanpa klaim sertifikasi yang belum diverifikasi.

## Arah desain

Reading this as: B2B charter company profile for mining and logistics buyers, sebagai situs web editorial industrial dengan palet navy, merah, dan paper serta aksen bentuk dari deck referensi, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- ENERGY 2: percaya diri, berani di judul, tidak kalem, tidak liar.
- RHYTHM 3: section full-bleed berganti latar dan komposisi: hero split, pita angka navy, daftar layanan dua kolom, pita proses navy, panel armada, peta, band klien, tentang split, penutup merah.
- MOTION 2: reveal judul dan angka, ticker nama kapal tipis, hover baris armada. Tanpa koreografi berat.

Yang diambil dari referensi deck: palet navy gelap dengan aksen merah, judul uppercase tebal dengan kata aksen merah, tombol pill, panah di dalam lingkaran merah, foto berbentuk arch, lencana lingkaran, dan langkah proses bernomor di lingkaran dengan garis putus-putus.

Yang tidak diambil: kartu slide membulat besar yang ditumpuk di atas kanvas, ghost word di belakang judul, kicker kecil di atas judul, dan section yang terasa seperti halaman presentasi.

## Token warna

Definisi di `@theme` pada `src/index.css`.

| Token Tailwind | Nilai | Pakai | Kontras |
|---|---|---|---|
| `--color-navy-950` | `#07101f` | Pita stats, pita proses, peta, kartu alamat, footer | - |
| `--color-navy-900` | `#0f172a` | Teks utama, border tombol sekunder | 16,8:1 dengan paper |
| `--color-navy-800` | `#1e293b` | Bidang daratan peta, lingkaran langkah | - |
| `--color-paper` | `#f3f0ea` | Latar hero, section armada, tentang | - |
| `--color-paper-raised` | `#faf8f4` | Baris hover, header tabel armada | - |
| `--color-white` | `#ffffff` | Latar section terang, teks di atas navy/merah | - |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang | 6,7:1 di paper |
| `--color-steel-300` | `#cbd5e1` | Teks sekunder di latar navy | di atas 10:1 di navy |
| `--color-brand` | `#f40001` | Kata aksen judul besar (min 24px), angka besar, garis, ikon di lingkaran merah, bentuk dekoratif | 3,8:1 di paper, 4,4:1 di navy |
| `--color-brand-strong` | `#c50000` | Tombol utama, link dan teks kecil merah di latar terang, latar section kontak, lencana | 5,5:1 di paper, 6,2:1 dengan putih |
| `--color-brand-dark` | `#9c0000` | Hover tombol merah dan link | 7,7:1 di paper |
| `--color-brand-soft` | `#fff1f1` | Hover nav, blob lembut, label di section merah | - |
| `--color-red-on-dark` | `#ff9b9b` | Teks kecil merah di latar navy | 9,5:1 di navy |
| `--color-line` | `rgba(7,16,31,0.14)` | Garis pemisah di terang | - |
| `--color-line-dark` | `rgba(243,240,234,0.18)` | Garis pemisah di gelap | - |
| `--shadow-panel` | `0 24px 60px -40px rgba(7,16,31,.38)` | Panel daftar armada, peta, kartu alamat | - |

Aturan:

- `#f40001` tidak pernah untuk teks kecil di latar terang. Teks putih di atas merah memakai `brand-strong` (6,2:1). Teks navy di atas `brand-strong` hanya untuk judul besar (3,1:1).
- Tombol utama: latar `brand-strong`, teks putih, pill. Hover `brand-dark`.
- Di section merah (`bg-brand-strong`), tombol memakai `.btn-light` (putih, teks navy).
- Blob dekoratif tidak boleh berada di belakang teks kecil. Bila mengganggu, sembunyikan di mobile atau pindahkan ke area kosong.
- Fokus keyboard: outline 2px solid `brand-strong` di latar terang, `red-on-dark` di latar gelap lewat kelas `on-dark`, offset 2px.

## Tipografi

Plus Jakarta Sans untuk display dan body, JetBrains Mono untuk label data dan angka kecil. Keduanya variable font self-host lewat `@fontsource-variable`.

- Display H1: Plus Jakarta Sans, weight 800, uppercase, letter-spacing -0.04em, `clamp(2.6rem, 6vw, 5rem)`, line-height 0.94. Baris kedua `brand`.
- H2 section: weight 800, uppercase, letter-spacing -0.035em, `clamp(2rem, 4.6vw, 3.9rem)`, line-height 0.98, `text-balance`. Kata aksen `brand` (atau `navy-950` di section merah).
- H3: weight 700, `clamp(1.15rem, 2vw, 1.5rem)`.
- Body: 15 sampai 17px, line-height 1.6 sampai 1.7, maksimal 60ch.
- Label data: JetBrains Mono, 11 sampai 13px, weight 500. Di pita navy boleh uppercase dengan tracking 0,08em untuk label stat.
- Tanpa kicker atau eyebrow di atas judul section. Judul harus menjelaskan section dengan sendirinya.
- Nama kapal ditulis uppercase karena nama properti kapal.

## Tata letak dan bentuk

- Section full-bleed, tanpa kartu slide membulat dan tanpa celah antar-section. Gutter konten `.shell` maksimal 1280px dengan `px-5 sm:px-8 lg:px-12`.
- Padding vertikal section `py-20 md:py-28`; pita stats dan band klien lebih rapat.
- Urutan latar: hero paper, stats navy, layanan putih, proses navy, armada paper, ticker navy, rute putih, klien putih dengan border atas-bawah, tentang paper, kontak merah, footer navy.
- Radius: tombol, filter, dan label `rounded-full`; panel daftar armada, peta, kartu alamat, kartu grup `1.5rem` sampai `2rem`; foto arch `rounded-t-[11rem] rounded-b-[2rem]`.
- Bayangan hanya `var(--shadow-panel)` pada panel utama (daftar armada, peta, kartu alamat).
- Motif berulang: lingkaran merah dekoratif di sudut komposisi hero dan tentang, lencana lingkaran "39 kapal" di atas foto hero, panah di lingkaran merah di samping tombol sekunder, garis merah di bawah judul hero, titik merah kecil pada daftar, dan lingkaran nomor langkah.
- Navbar: sticky, putih, border bawah 1px, tinggi 64px mobile dan 76px desktop. Wordmark teks "Bunga Teratai" dengan titik merah di kiri. Link nav pill hover `brand-soft`. CTA pill merah. Tanpa logo vektor sampai klien memberi file resmi.
- Footer: navy-950 penuh, tiga blok (identitas, navigasi, alamat dan kanal terverifikasi), lingkaran dekoratif tipis di sudut.
- Tanpa gradient dekoratif, glassmorphism, atau grid background.

## Struktur halaman (satu halaman, anchor)

Navbar berisi: Beranda (`#beranda`), Layanan (`#layanan`), Armada (`#armada`), Rute (`#rute`), Tentang (`#tentang`), Kontak (`#kontak`), plus CTA "Minta penawaran" ke WhatsApp template default. Jika nomor WhatsApp belum terverifikasi, CTA diarahkan ke `#kontak`.

### Hero `#beranda`

- Full-bleed latar paper dengan blob `brand-soft` besar di kanan atas (terpotong rapi oleh section).
- Grid dua kolom di desktop. Kiri: H1 uppercase dua baris dengan baris kedua `brand`, garis merah, paragraf pembuka ("Sejak 1994, PT Bunga Teratai melayani..."), CTA pill merah "Minta penawaran" dan pill outline "Lihat armada" dengan panah di lingkaran merah.
- Kanan: foto KM Prince Soya berbentuk arch (`rounded-t-[11rem]`), lingkaran merah solid di belakang sudut kanan atas, ring `brand/25` di sudut kiri bawah, dan lencana lingkaran merah di atas foto berisi "39 kapal". Caption kredit kecil di bawah foto.
- Mobile: satu kolom, teks dulu, lalu foto arch.

### StatsStrip (pita navy)

- Pita full-bleed navy-950 dengan blob merah tipis di kanan atas.
- Enam angka: total kapal, tugboat, tongkang, kapal penumpang, SPOB, tahun berdiri. Angka besar tabular, total memakai `brand`, lainnya putih. Label mono steel-300 di bawah. Di desktop ada garis pemisah vertikal antar-sel.
- Nilai dari `getFleetStats()` dan `company.foundedYear`. `<dt>` sebelum `<dd>`, urutan visual dibalik dengan `flex-col-reverse`.

### Layanan `#layanan`

- Full-bleed putih. Dua kolom: kiri judul dan intro (sticky di desktop), kanan daftar empat layanan dengan garis pemisah 1px.
- Tiap item: judul bold, titik merah kecil di kanan, deskripsi, dan tautan luar galangan dengan panah. Tanpa nomor urut dan tanpa kartu.
- Layanan belum terverifikasi tidak dirender.

### Alur charter (pita navy)

- Full-bleed navy-950 dengan blob merah tipis di kanan bawah.
- Judul dan intro di atas. Empat langkah dalam grid: lingkaran navy-800 bergaris dengan nomor merah besar, dihubungkan garis merah putus-putus di desktop. Judul putih, deskripsi steel-300.
- CTA pill merah "Kirim kebutuhan charter".

### Armada `#armada`

- Full-bleed paper. Judul dari `getFleetStats()`.
- Baris alat: filter pill (Semua, Tugboat, Tongkang, Kapal penumpang, SPOB) dengan `aria-pressed`, dan label jumlah `aria-live`.
- Panel putih `rounded-[1.5rem]` dengan bayangan `--shadow-panel` dan border. Header kolom desktop: Kapal, Jenis, GT, Tahun, Daya.
- **Daftar dapat digulir di dalam panel** (`.fleet-scroll`): tinggi 365px, menampilkan tepat 5 baris sekaligus, baris 72px, sisanya digulir. Scrollbar bergaya navy di track paper. Wadah `tabIndex={0}`, `role="region"`, berlabel, dan mereset `scrollTop` saat filter berubah.
- Tiap kapal adalah `<details>` dengan ringkasan 72px: nama uppercase, jenis, GT, tahun, daya, chevron. Mobile menampilkan nama plus baris mono jenis, GT, tahun. Isi terbuka: Jenis, Dibuat, Mesin, Daya. Tongkang berdaya "Tidak bermesin".
- Keterangan di bawah panel: daftar menampilkan 5 kapal sekaligus dan bisa digulir untuk melihat 39 kapal; catatan dimensi menyusul setelah verifikasi. Tanpa kolom pencarian.

### Ticker armada

- Pita navy-950 tipis full-bleed setelah section armada. Nama kapal berjalan horizontal dengan titik merah, jeda saat hover, berhenti saat reduced motion. `aria-hidden="true"`.

### Rute `#rute`

- Full-bleed putih, dua kolom.
- Kiri: judul, intro, label "Pelabuhan tercatat", daftar sembilan pelabuhan dalam dua kolom dengan titik merah dan garis 1px, catatan peta ilustrasi.
- Kanan: panel navy-950 `rounded-[2rem]` berisi peta SVG; daratan navy-800, rute merah putus-putus dari Samarinda, label mono steel-300. Lingkaran `brand-soft` di belakang sudut kanan atas panel.

### Klien (band putih)

- Band putih dengan border atas-bawah, padding lebih rapat.
- Kiri: judul compact dan intro. Kanan: lima nama klien dalam grid dua kolom dengan titik merah dan garis pemisah. Tanpa logo, tanpa kutipan, tanpa testimoni.

### Tentang `#tentang`

- Full-bleed paper, dua kolom. Mobile: teks dulu, foto di bawah.
- Kiri (desktop): foto `boarding.webp` berbentuk arch tinggi 380 sampai 580px, lingkaran merah di belakang sudut kiri atas, ring `brand/25` di kanan bawah, caption kredit.
- Kanan: judul, dua paragraf, blok tonggak 1994 dengan angka merah besar, judul, deskripsi, dan bar navy. Kartu grup putih `rounded-[1.5rem]` berisi PT Syukur Bersaudara dan tautan pill outline.
- Garis waktu hanya entri terverifikasi.

### Kontak `#kontak`

- Full-bleed `brand-strong` (merah kuat) dengan teks putih. Ring navy transparan di kanan atas dan lingkaran navy-950 besar di kanan bawah.
- Kiri: judul putih dengan kata aksen navy-950, intro putih, label "Pilih kebutuhan", dan lima tombol pill putih (`.btn-light`) per kebutuhan WhatsApp.
- Kanan: kartu navy-950 `rounded-[2rem]` berisi alamat resmi dan tautan nomor WhatsApp besar putih. Telepon/email hanya tampil bila terverifikasi.
- Tanpa form. Teks menjelaskan tidak ada data yang dikirim atau disimpan.
- Bila nomor WhatsApp belum terverifikasi, tombol tidak dirender; tampil teks arahan.

### Footer

- Navy-950 penuh, blob merah tipis di kanan atas. Tiga blok: identitas, navigasi, alamat dan WhatsApp. Baris hak cipta di bawah garis.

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
- Ticker: 40 detik linear, pause saat hover atau fokus, `animation: none` saat reduced motion.
- Baris armada: hover latar paper-raised, chevron berputar saat terbuka.
- Tanpa fade-up pada semua elemen.

## SEO dan aksesibilitas

- `index.html`: title, description, canonical (aktif setelah domain final), OG dan Twitter card, JSON-LD `Organization` hanya dengan field terverifikasi.
- Satu h1, heading tidak melompati level, landmark header, nav, main, footer.
- Skip link ke `#main-content` jalan pada Tab pertama.
- Menu mobile: `aria-controls="mobile-menu"`, `aria-expanded`, Escape menutup dan mengembalikan fokus ke tombol, klik tautan menutup menu.
- Daftar armada dapat difokus keyboard dan digulir dengan keyboard.
- Gambar wajib `width`, `height`, `alt`. Teks alternatif menjelaskan isi foto.
- Semua target sentuh minimal 44px (QA memeriksa minimal 40px di desktop dan mobile).
- `<noscript>` berisi nama perusahaan, alamat, dan tautan WhatsApp.
- Bentuk dekoratif selalu `aria-hidden="true"` atau `pointer-events-none`.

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
- `src/App.tsx` menyusun Navbar, section full-bleed, Footer.
- Data lokal: `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`.
- `src/data/fleet.ts` mengekspor `fleet` dan `getFleetStats(fleet)`.
- `src/data/content.ts` menurunkan angka pada copy dari `getFleetStats(fleet)`.
- `src/data/whatsapp.ts` mengekspor `whatsappNumber` (`6281258070694`), `templates` per kebutuhan, `needOptions`, dan `waLink(number, message)`.
- Kelas utilitas di `src/index.css`: `.btn-primary`, `.btn-secondary`, `.btn-inverse`, `.btn-light`, `.arrow-dot`, `.nav-link`, `.rule-red`, `.label-mono`, `.fleet-scroll`.
- `scripts/fetch-assets.mjs` mengunduh kandidat foto, mengonversi ke WebP, dan membuat favicon serta ikon dari inisial teks.
- `scripts/qa.mjs` berjalan dengan Chrome lokal lewat `playwright-core`; memeriksa input lockdown, tautan WhatsApp, tinggi dan jumlah baris terlihat pada `.fleet-scroll`, keyboard, overflow, reduced motion, aset, dan anggaran ukuran.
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
