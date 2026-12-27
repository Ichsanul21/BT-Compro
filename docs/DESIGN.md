# Desain: Company Profile PT Bunga Teratai

Status: situs web company profile dengan alur cerita yang tersambung. DNA visual dari deck referensi `C:\Users\Shifted\Downloads\9de20e659cbaea92c767bb601fc0a5c8.jpg` dipakai sebagai aksen (navy dan merah, judul uppercase, foto arch, lencana lingkaran, tombol pill, lingkaran langkah). Stack mengikuti `D:\ICHSAN\Prototype\compro-sb`.
Tanggal: 2026-12-27.

## Ringkasan

Satu halaman statis untuk PT Bunga Teratai, perusahaan pelayaran di Samarinda. Situs menjelaskan siapa perusahaan ini, armada seperti apa yang dikelola, apa yang dikerjakan, bagaimana cara bekerja, mengapa konteks Sungai Mahakam penting, siapa kliennya, dan bagaimana menghubungi mereka.

Tanpa backend dan tanpa input pengunjung. Kontak hanya lewat tautan WhatsApp bertemplate tetap.

## Audiens dan tujuan

- Primer: klien charter B2B dan calon klien (tambang, logistik, perdagangan batu bara dan curah).
- Sekunder: mitra galangan, kandidat kerja, penumpang.
- Tujuan: pengunjung memahami perusahaan dan armadanya, lalu membuka WhatsApp untuk berdiskusi.
- Nada copy: korporat, tenang, manusiawi, informatif. Bukan iklan, bukan hard-selling, bukan slogan.

## Non-goals

- Tanpa backend, database, admin, login, atau form.
- Tanpa daftar atau spesifikasi per kapal di halaman.
- Tanpa peta rute atau ticker nama kapal.
- Tanpa booking tiket, versi Inggris, testimoni, angka keuangan, atau klaim sertifikasi.

## Arah desain

Reading this as: B2B charter company profile for mining and logistics buyers, situs editorial industrial dengan alur cerita company profile, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- Section full-bleed berganti latar dan komposisi: hero paper, pita angka navy, tentang putih, armada paper, layanan putih, cara kerja navy, konteks Mahakam paper, klien putih, kontak merah, footer navy.
- Tidak ada kartu slide membulat yang ditumpuk, tidak ada ghost word, tidak ada kicker eyebrow di atas judul.

## Token warna

Definisi di `@theme` pada `src/index.css`.

| Token Tailwind | Nilai | Pakai | Kontras |
|---|---|---|---|
| `--color-navy-950` | `#07101f` | Pita angka, pita proses, kartu alamat, footer | - |
| `--color-navy-900` | `#0f172a` | Teks utama, border tombol sekunder | 16,8:1 dengan paper |
| `--color-navy-800` | `#1e293b` | Lingkaran langkah di pita navy | - |
| `--color-paper` | `#f3f0ea` | Latar hero, armada, konteks, navbar atas | - |
| `--color-paper-raised` | `#faf8f4` | Pendukung | - |
| `--color-white` | `#ffffff` | Latar section terang, panel, teks di atas navy/merah | - |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang | 6,7:1 di paper |
| `--color-steel-300` | `#cbd5e1` | Teks sekunder di latar navy | di atas 10:1 di navy |
| `--color-brand` | `#f40001` | Kata aksen judul besar (min 24px), angka besar, garis, ikon di lingkaran merah, bentuk dekoratif | 3,8:1 di paper, 4,4:1 di navy |
| `--color-brand-strong` | `#c50000` | Tombol utama, link dan teks kecil merah di latar terang, latar section kontak, lencana | 5,5:1 di paper, 6,2:1 dengan putih |
| `--color-brand-dark` | `#9c0000` | Hover tombol merah dan link | 7,7:1 di paper |
| `--color-brand-soft` | `#fff1f1` | Hover nav, blob lembut, label di section merah | - |
| `--color-red-on-dark` | `#ff9b9b` | Teks kecil merah di latar navy | 9,5:1 di navy |
| `--color-line` | `rgba(7,16,31,0.14)` | Garis pemisah di terang | - |
| `--color-line-dark` | `rgba(243,240,234,0.18)` | Garis pemisah di gelap | - |
| `--shadow-panel` | `0 24px 60px -40px rgba(7,16,31,.38)` | Kartu alamat di section kontak | - |

Aturan: `#f40001` tidak untuk teks kecil di latar terang; pakai `brand-strong`. Teks navy di atas `brand-strong` hanya untuk judul besar. Fokus keyboard memakai kelas `on-dark` di latar gelap.

## Tipografi

Plus Jakarta Sans (display dan body) dan JetBrains Mono (label data), self-host lewat `@fontsource-variable`.

- H1: weight 800, uppercase, tracking -0.04em, `clamp(2.5rem, 5.6vw, 4.7rem)`, line-height 0.95. Baris kedua `brand`.
- H2: weight 800, uppercase, tracking -0.035em, `clamp(2rem, 4.6vw, 3.9rem)`, line-height 0.98, `text-balance`. Kata aksen `brand` (atau `navy-950` di section merah).
- H3: weight 700, `clamp(1.15rem, 2vw, 1.5rem)`.
- Body: 15 sampai 17px, line-height 1.6 sampai 1.7, maksimal 60ch.
- Label data: JetBrains Mono, 11 sampai 13px.
- Tanpa kicker atau eyebrow di atas judul.

## Tata letak dan bentuk

- Section full-bleed, `.shell` maksimal 1280px, padding vertikal `py-20 md:py-28`.
- Radius: tombol dan pill `rounded-full`; panel armada, kartu alamat, kartu grup `1.5rem` sampai `2rem`; foto arch `rounded-t-[11rem] rounded-b-[2rem]`.
- Motif: lingkaran merah dekoratif, ring `brand/25`, lencana lingkaran "39 kapal" di foto hero, panah di lingkaran merah, titik merah pada daftar, lingkaran nomor langkah dengan garis putus-putus.
- Bayangan hanya `var(--shadow-panel)` di kartu alamat.
- Tanpa gradient dekoratif, glassmorphism, grid background, atau ghost word.

### Navbar

- Fixed di atas. Di posisi paling atas: full-width putih tanpa border, tinggi 64px mobile dan 80px desktop, konten dalam lebar maksimal 1280px. Setelah scroll lebih dari 24px: menyusut jadi pill mengambang (`rounded-full`, tinggi 64px, lebar maksimal 1040px, latar putih, tanpa border, hanya shadow lembut) dengan transisi 300ms.
- Kiri: ikon `/icon-512.png` 40px dengan sudut 12px, wordmark teks "Bunga Teratai", subjudul mono "Samarinda". Kanan: CTA pill merah "Hubungi kami" (44px) dan tombol menu mobile 44px.
- Link nav: Beranda, Tentang, Armada, Layanan, Kontak. Saat pill, jarak dan padding dijaga rapi: ikon dan teks tidak terpotong, CTA tidak menempel tepi pill.
- Menu mobile memakai `button[aria-controls="mobile-menu"]`, Escape menutup dan mengembalikan fokus, klik tautan menutup. Panel mobile putih: di atas menempel penuh di bawah bar, saat scrolled menjadi dropdown `rounded-3xl` di bawah pill.

## Alur cerita dan struktur halaman

Urutan section dirancang sebagai cerita yang saling menyambung, bukan daftar.

### Hero `#beranda`

- Mengenalkan asal-usul: H1 "Berangkat dari Samarinda. Sejak 1994." Subjudul menjelaskan perusahaan didirikan 1994 dan mengelola 39 kapal milik sendiri untuk batu bara, curah, dan penumpang dari Kalimantan Timur.
- CTA pill merah "Hubungi via WhatsApp" dan pill outline "Kenali perusahaan" (menuju `#tentang`).
- Kanan: foto kapal penumpang berbentuk arch, lingkaran merah di belakang, ring `brand/25`, lencana lingkaran merah "39 kapal", caption kredit tanpa nama kapal.

### StatsStrip (pita navy)

- Enam angka: 39, 18, 18, 2, 1, 1994. Total memakai `brand`, lainnya putih. Label mono steel-300.
- Nilai dari `getFleetStats()` dan `company.foundedYear`.

### Tentang `#tentang`

- Section putih, dua kolom. Kiri: foto arch penumpang naik kapal dengan lingkaran merah dan ring, caption tanpa nama kapal.
- Kanan: H2 "Armada dan galangan, dalam satu grup usaha." Dua paragraf: pendirian 1994 dan layanan penumpang/barang, pertumbuhan armada, serta alasan perawatan ditangani galangan grup PT Syukur Bersaudara.
- Kutipan fakta 1994 dengan garis merah kiri. Kartu grup usaha berisi nama dan tautan PT Syukur Bersaudara.

### Armada `#armada`

- Section paper. H2 "39 kapal, dikelola sendiri." Intro: empat jenis kapal, semuanya milik perusahaan dan dirawat di galangan grup.
- Grid empat blok (gap-px di atas latar garis, rounded 2rem): Tugboat 18 unit, Tongkang 18 unit, Kapal penumpang 2 unit, SPOB 1 unit. Tiap blok berisi angka besar, nama jenis, dan peran singkat:
  - Tugboat: menggerakkan tongkang, dibangun di Samarinda 1997 dan 2025.
  - Tongkang: mengangkut batu bara dan curah, dibuat di Batam 2007 dan 2025.
  - Kapal penumpang: menghubungkan Samarinda dan Parepare, salah satunya Ro-Ro sekitar 97 meter.
  - SPOB: self-propelled oil barge.
- Paragraf penutup menyambungkan ke layanan: komposisi ini melayani muatan curah, charter, dan penumpang; jenis dan jumlah unit dibahas saat diskusi.
- Tidak ada nama kapal, spesifikasi per unit, filter, atau daftar memanjang.

### Layanan `#layanan`

- Section putih, dua kolom: kiri H2 "Empat pekerjaan, yang saling menopang." dan intro yang menyambungkan tongkang/tugboat, kapal penumpang, dan galangan.
- Kanan: empat layanan dengan garis pemisah 1px, titik merah di kanan judul, deskripsi, dan tautan galangan. Tanpa nomor urut dan tanpa kartu.

### Cara kerja (pita navy)

- Full-bleed navy dengan H2 "Dari percakapan pertama ke jadwal berangkat."
- Empat langkah: Kirim kebutuhan, Penawaran, Kontrak, Operasi. Lingkaran navy-800 bernomor merah, garis putus-putus merah di desktop, deskripsi steel-300.
- CTA "Sampaikan kebutuhan Anda".

### Konteks Sungai Mahakam `#lapangan`

- Section paper dua kolom. Kiri: angka besar `±200` warna `brand`, label "pergerakan kapal per hari di Sungai Mahakam", sitasi kecil "Sumber: Kaltim Kece, September 2025.", garis merah.
- Kanan: H2 "Jadwal mengikuti irama Sungai Mahakam." Dua paragraf tentang Mahakam sebagai jalur utama batu bara, arus dan pasang surut yang memengaruhi keberangkatan, serta pengalaman itu yang membentuk cara kerja dan perawatan armada sendiri.
- Menggantikan section peta rute lama.

### Klien (band putih)

- Band putih dengan border atas-bawah. Kiri H2 compact "Klien kami, pengirim batu bara dan logistik." dan intro. Kanan lima nama klien dalam grid dua kolom dengan titik merah dan garis pemisah.

### Kontak `#kontak`

- Full-bleed `brand-strong` dengan teks putih, ring navy transparan di kanan atas, lingkaran navy-950 di kanan bawah.
- Kiri: H2 "Mari bicara soal pengiriman Anda." Intro menjelaskan cara kerja WhatsApp dan bahwa tidak ada data yang dikirim atau disimpan. Label "Pilih topik pembicaraan", lalu lima tombol pill putih (`.btn-light`) per topik. Tanpa form.
- Kanan: kartu navy-950 bersudut `2rem` berisi alamat resmi dan nomor WhatsApp besar putih.

### Footer

- Navy-950, tiga blok (identitas dan tagline, navigasi, alamat dan WhatsApp), baris hak cipta.

## Penutupan input

- Tanpa form, input, textarea, select, contenteditable, fetch, XHR, cookie, storage, atau analytics.
- Template WhatsApp tetap di kode. `waLink(number, message)` menyusun `https://wa.me/<digit>?text=<encoded>`.
- Semua tautan keluar memakai `target="_blank" rel="noopener noreferrer"`.

## Motion

- Reveal headline saat masuk viewport; reduced motion langsung menampilkan tanpa transisi; print memaksa reveal terlihat.
- Foto hero: skala halus 1.04 ke 1 saat load.
- Navbar: transisi ukuran, radius, latar, dan shadow 300ms saat melewati 24px scroll.
- Hover baris/tombol memakai transisi warna.
- Tanpa marquee dan tanpa fade-up massal.

## SEO dan aksesibilitas

- `index.html`: title, description, canonical setelah domain final, OG/Twitter card, JSON-LD Organization dengan field terverifikasi, `<noscript>` berisi nama, alamat, dan WhatsApp.
- Satu h1, heading tidak melompati level, landmark header/nav/main/footer, skip link ke `#main-content`.
- Menu mobile: Escape menutup dan mengembalikan fokus, klik tautan menutup, target sentuh minimal 44px.
- Gambar wajib `width`, `height`, `alt`. Bentuk dekoratif `aria-hidden`.
- QA memeriksa skip link, anchor tidak tertutup navbar, overflow 320/390/1440, target sentuh, reduced motion, dan penutupan input.

## Anggaran performa

- Muatan awal maksimal 1,5 MB, hero maksimal 250 KB, JS maksimal 90 KB gzip, CSS maksimal 30 KB gzip, font maksimal 200 KB, LCP di bawah 2,5 detik, CLS di bawah 0,05.
- Target Lighthouse mobile minimal 90 semua kategori. Angka dilaporkan hanya dari pengukuran.

## Teknis

- Vite 8, React 19, TypeScript 7, Tailwind CSS v4.
- Urutan `App.tsx`: Navbar, Hero, StatsStrip, About, Fleet, Services, CharterSteps, Context, Clients, Contact, Footer.
- Data: `src/data/content.ts` (copy dan turunan jumlah/rentang tahun), `src/data/fleet.ts` (39 kapal, sumber angka), `src/data/whatsapp.ts` (nomor, template, `waLink`).
- Komponen: Navbar (scroll shrink pill), Hero, StatsStrip, SectionHeading (title, titleAccent, intro, tone), About, Fleet, Services, CharterSteps, Context, Clients, Contact, Footer, Media, Reveal, WhatsAppButton.
- Kelas CSS: `.btn-primary`, `.btn-secondary`, `.btn-inverse`, `.btn-light`, `.arrow-dot`, `.nav-link`, `.rule-red`, `.label-mono`.
- `scripts/qa.mjs`: input lockdown, template WhatsApp, ringkasan armada tanpa nama per kapal, navbar shrink pill, anchor, keyboard, overflow, reduced motion, aset, anggaran ukuran.
- `scripts/check-data.ts`: 39 kapal, statistik, 4 kelompok armada, template sama dengan `docs/CONTENT.md`, guardrail kata dan nama kapal.
- Deploy: `npm run build` ke `dist/`, hosting statis.

## Batasan konten

Lihat `docs/CONTENT.md`. Ringkas: 39 kapal dari PDF, 5 klien terverifikasi, tanpa testimoni, tanpa angka keuangan, tanpa klaim sertifikasi, tanpa nama kapal per unit di halaman.

## Pertanyaan terbuka untuk klien

1. Telepon resmi, email, dan jam kerja.
2. Dimensi dan kapasitas muatan tiap tongkang, serta mesin KM Tata Armada 01 dan TB Syukur 82.
3. Konfirmasi jumlah karyawan, sertifikasi, dan tahun PT Syukur Bersaudara.
4. Logo vektor dan foto asli beresolusi tinggi.
5. Izin tertulis pemakaian foto pihak ketiga atau foto pengganti.
6. Domain resmi dan alamat email bisnis.
7. Konfirmasi layanan yang benar-benar ditawarkan (charter, jasa tunda, angkutan curah).
