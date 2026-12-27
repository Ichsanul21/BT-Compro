# Desain: Company Profile PT Bunga Teratai

Status: arah disetujui. Stack mengikuti `D:\ICHSAN\Prototype\compro-sb`. Data menunggu konfirmasi klien yang tercatat di `docs/CONTENT.md`.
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

- A. Editorial typographic (dipilih). "Wah" dari tipografi, foto asli, komposisi variatif, animasi ringan. Ringan dan cepat.
- B. Cinematic scroll video. Hero video drone Mahakam. Dampak filmis, tapi biaya produksi naik dan mobile berat.
- C. Hybrid 3D interaktif. Paling dekat ke situs maritim Awwwards. Ukuran 5 sampai 10 MB, keluar dari syarat ringan. Ditolak.

## Arah desain

Reading this as: B2B charter company profile for mining and logistics buyers, in an editorial industrial maritime style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- ENERGY 2: percaya diri, tidak kalem, tidak liar.
- RHYTHM 3: tiap section beda komposisi. Foto penuh, strip angka, daftar layanan, tabel armada, peta rute, blok gelap, CTA WhatsApp.
- MOTION 2: reveal saat scroll, marquee nama armada, hover baris armada. Tanpa koreografi berat.

Referensi:

- Terminal Industries (Awwwards SOTD 2025): tipografi struktural untuk bisnis pelabuhan, tanpa WebGL.
- SeaHawk Maritime (Honorable Mention 2024): palet biru dan merah sinyal, daftar armada.
- Olympic Subsea (Honorable Mention 2026): grid dan list armada.
- Oris Maritime (Nominee 2026): peta dan portofolio armada.
- syukurbersaudara.id dan compro-sb: kesinambungan warna, font, dan stack dengan situs grup.

## Token warna

Definisi di `@theme` pada `src/index.css`.

| Token Tailwind | Nilai | Pakai | Kontras |
|---|---|---|---|
| `--color-navy-950` | `#07101f` | Latar gelap utama | - |
| `--color-navy-900` | `#0f172a` | Teks utama, latar gelap | 16,8:1 dengan paper |
| `--color-navy-800` | `#1e293b` | Latar blok gelap kedua | - |
| `--color-paper` | `#f3f0ea` | Latar utama halaman | - |
| `--color-paper-raised` | `#faf8f4` | Permukaan terangkat, baris hover | - |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang | 6,7:1 di paper |
| `--color-steel-300` | `#cbd5e1` | Teks sekunder di latar gelap | di atas 10:1 di navy |
| `--color-steel-200` | `#e2e8f0` | Garis di latar terang | - |
| `--color-brand` | `#f40001` | Teks besar minimal 24px, angka besar, garis, marquee | 3,8:1 di paper, 4,4:1 di navy |
| `--color-brand-strong` | `#c50000` | Teks kecil, link, tombol di latar terang | 5,5:1 di paper, 6,2:1 di putih |
| `--color-brand-dark` | `#9c0000` | Hover dan active tombol merah | 7,7:1 di paper |
| `--color-brand-soft` | `#fff1f1` | Latar blok sorotan | - |
| `--color-red-on-dark` | `#ff9b9b` | Teks kecil merah di latar navy | 9,5:1 di navy |
| `--color-line` | `rgba(7,16,31,0.14)` | Garis pemisah di terang | - |
| `--color-line-dark` | `rgba(243,240,234,0.18)` | Garis pemisah di gelap | - |

Aturan:

- `#f40001` tidak pernah untuk body copy atau teks di bawah 24px.
- Tombol utama: latar `brand-strong`, teks putih. Hover `brand-dark`.
- Fokus keyboard: outline 2px solid `brand-strong` di latar terang, `red-on-dark` di latar gelap lewat kelas `on-dark`, offset 2px.
- Tanpa warna di luar token di atas.
- Tanpa gradient dekoratif. Latar solid.

## Tipografi

Ikut compro-sb: Plus Jakarta Sans untuk display dan body, JetBrains Mono untuk label data dan angka kecil. Keduanya variable font self-host lewat `@fontsource-variable`.

- Display H1: Plus Jakarta Sans, weight 700, letter-spacing -0.04em, `clamp(2.6rem, 8vw, 6.5rem)`, line-height 0.98, sentence case.
- H2: Plus Jakarta Sans, weight 600, letter-spacing -0.035em, `clamp(1.9rem, 4.2vw, 3.5rem)`, line-height 1.04.
- H3: Plus Jakarta Sans, weight 600, `clamp(1.15rem, 1.8vw, 1.5rem)`.
- Body: Plus Jakarta Sans, 17px, line-height 1.65, maksimal 68ch.
- Label data dan nomor section: JetBrains Mono, 11 sampai 13px, weight 500, tanpa uppercase dengan tracking lebar. Huruf kecil biasa lebih baik.
- Nama kapal ditulis uppercase karena nama properti kapal, memakai Plus Jakarta Sans weight 600.
- Tanpa font ketiga.

## Tata letak dan bentuk

- Lebar konten maksimal 1320px, gutter `clamp(20px, 4vw, 64px)`.
- Padding vertikal section 72px, 112px, atau 160px sesuai bobot section. Tidak seragam.
- Radius 0 untuk semua tombol, kartu, blok, dan input. Tanpa pill badge.
- Tanpa bayangan berlapis. Pemisah memakai garis 1px dan ruang kosong. Ini berbeda dari compro-sb yang memakai kartu membulat dan shadow.
- Tombol: persegi, border 1px, tinggi minimal 48px, teks 15px weight 600. Varian utama (merah solid), sekunder (garis di terang), terbalik (garis di gelap).
- Header: sticky, tinggi 72px desktop dan 64px mobile, latar paper dengan garis bawah 1px.
- Wordmark teks "Bunga Teratai" dengan baris "Samarinda" kecil. Tanpa logo sampai klien memberi file vektor.
- Tanpa ikon dekoratif. Ikon Lucide hanya untuk tombol menu mobile (Menu, X) dan tautan WhatsApp (MessageCircle). Tidak lebih.
- Footer: tiga blok (identitas, navigasi, alamat dan kanal terverifikasi). Bukan empat kolom template.

## Motif identitas

- Garis sinyal merah: garis horizontal `brand` 2px di bawah headline hero, di pemisah daftar armada, dan di marquee.
- Marquee nama armada: daftar nama kapal berjalan horizontal, jeda saat hover, berhenti total saat `prefers-reduced-motion`.
- Angka kapal besar: "39" dengan `brand` di hero dan section armada, berasal dari `getFleetStats()`.
- Peta rute SVG buatan sendiri: garis rute Samarinda ke pelabuhan, bukan gambar peta presisi. Label Samarinda, Muara Berau, Parepare, Kendari, Bontang, Banjarmasin. Hanya wilayah yang didukung data.

## Motion

Semua animasi opsional dan tidak boleh menyembunyikan konten.

- Reveal headline dan angka saat masuk viewport lewat komponen `Reveal` (IntersectionObserver) dan CSS transition. Section lain tampil langsung tanpa animasi. Saat `prefers-reduced-motion: reduce`, elemen langsung tampil tanpa transisi. Saat print, reveal dipaksa terlihat.
- Foto hero: skala halus 1.04 ke 1 dengan CSS saat load awal. Tanpa parallax di mobile.
- Marquee: durasi 40 detik linear, pause saat hover atau fokus, `animation: none` di reduced motion.
- Baris armada: hover dan focus mengubah latar ke paper-raised. Tanpa JS tambahan.
- Tanpa fade-up pada semua elemen. Reveal hanya untuk headline dan angka.

## Struktur halaman (satu halaman, anchor)

Navbar berisi: Beranda (`#beranda`), Layanan (`#layanan`), Armada (`#armada`), Rute (`#rute`), Tentang (`#tentang`), Kontak (`#kontak`), plus CTA "Minta penawaran" ke WhatsApp template default. Jika nomor WhatsApp belum terverifikasi, CTA diarahkan ke `#kontak`.

### Hero `#beranda`

- Foto penuh tugboat atau tongkang di Mahakam. Bila foto berlisensi belum ada, blok placeholder berlabel.
- H1 dua baris, satu kata atau frasa ditekankan `brand`.
- Subjudul satu kalimat, dua CTA: "Minta penawaran" (WhatsApp) dan "Lihat armada" (`#armada`).
- Strip angka di bawah hero, langsung dari `getFleetStats()`: total kapal, tugboat, tongkang, kapal penumpang, SPOB, sejak 1994. Angka besar, label mono kecil.

### Layanan `#layanan`

- Empat layanan dari `services` di `src/data/content.ts`: charter tongkang dan tugboat, angkutan batu bara dan curah, kapal penumpang Samarinda sampai Parepare, galangan PT Syukur Bersaudara (tautan keluar).
- Layanan berstatus belum terverifikasi (jasa tunda) tidak dirender.
- Alur charter 4 langkah ditulis sebagai daftar bernomor besar: kirim kebutuhan, penawaran, kontrak, operasi.

### Armada `#armada`

- Judul dan hitungan dari data.
- Tombol filter: Semua, Tugboat, Tongkang, Kapal penumpang, SPOB. Tombol asli dengan `aria-pressed`, state React, tanpa URL query.
- Daftar armada per grup. Kolom: nama, GT, tahun, mesin, daya. Detail dimensi dan kapasitas belum ada di data, jangan dikarang.
- Mobile: daftar bertumpuk, bukan tabel lebar. Desktop: baris rapi dengan garis pemisah.
- Marquee nama armada di atas daftar.
- Tanpa kolom pencarian atau input.

### Rute `#rute`

- Peta SVG dan daftar wilayah operasi dari data AIS: Samarinda, Muara Berau, Banjarmasin, Bontang, Kendari, Majene, Parepare, Senipah, Semarang.
- Teks ringkas bahwa peta adalah ilustrasi wilayah, bukan janji rute layanan.

### Klien

- Lima nama teks terverifikasi di `docs/CONTENT.md`. Tanpa logo, tanpa kutipan.
- Boleh ditempatkan sebagai sub-blok setelah Rute atau di dalam Tentang.

### Tentang `#tentang`

- Narasi singkat pendirian 1994 di Samarinda, tanpa klaim riwayat yang belum terverifikasi.
- Garis waktu hanya entri berstatus verified di `src/data/content.ts`. Sampai klien mengonfirmasi, hanya 1994 yang tampil.
- Blok grup: PT Bunga Teratai dan PT Syukur Bersaudara (galangan kapal) dengan tautan keluar, tanpa tahun.

### Kontak `#kontak`

- Alamat resmi.
- Tanpa form. Hanya tombol anchor WhatsApp ke nomor `6281258070694` per kebutuhan: charter tongkang, charter tugboat, angkutan curah, kapal penumpang, galangan. Teks template sudah terisi dari `docs/CONTENT.md`.
- Telepon, email, dan kanal lain hanya tampil jika berstatus verified di data.
- Tidak ada tombol mati. Jika nomor WhatsApp belum terverifikasi, daftar tombol WA diganti teks arahan kontak dan alamat.
- Footer di bawahnya: identitas, tautan anchor, alamat, kredit foto.

## Penutupan input

- Tanpa form, input, textarea, select, atau contenteditable.
- Tanpa fetch, XHR, API, cookie, storage, atau analytics.
- Template WhatsApp tetap di kode, bukan dari ketikan pengunjung.
- `waLink(number, message)` menyusun `https://wa.me/<digit>?text=<encoded>`.
- Semua tautan keluar memakai `target="_blank" rel="noopener noreferrer"`.

## SEO dan aksesibilitas

- `index.html`: title, description, canonical domain final, OG dan Twitter card, JSON-LD `Organization` hanya dengan field terverifikasi.
- Satu h1, heading tidak melompati level, landmark header, nav, main, footer.
- Skip link ke `#main-content` jalan pada Tab pertama.
- Menu mobile: `aria-controls="mobile-menu"`, `aria-expanded`, Escape menutup dan mengembalikan fokus ke tombol, klik tautan menutup menu.
- Gambar wajib `width`, `height`, `alt`. Teks alternatif menjelaskan isi foto.
- Semua target sentuh minimal 44px.
- `<noscript>` berisi nama perusahaan dan alamat.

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
- `src/App.tsx` menyusun Navbar, section, Footer.
- Data lokal: `src/data/content.ts`, `src/data/fleet.ts`, `src/data/whatsapp.ts`.
- `src/data/fleet.ts` mengekspor `fleet` dan `getFleetStats(fleet)`. Komponen menghitung daftar dari sini.
- `src/data/whatsapp.ts` mengekspor `whatsappNumber` (`6281258070694`, dari pemilik proyek), `templates` per kebutuhan, dan `waLink(number, message)`.
- `scripts/fetch-assets.mjs` mengunduh kandidat foto, mengonversi ke WebP, dan membuat favicon serta ikon dari inisial teks.
- `scripts/build-og.mjs` merender `public/og-image.jpg` 1200x630.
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
