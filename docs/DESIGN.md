# Desain Opsi 2: PT Bunga Teratai — "Logbook Maritim"

Status: Opsi 2, alternatif dari Opsi 1 di branch `feat/compro-bt`. Arah visual baru yang sengaja dibedakan dari Opsi 1 (editorial uppercase, pill, arch, paper/navy) dan dari syukurbersaudara.id (putih, pill mengambang, kartu membulat, pink pastel). DNA yang tersisa dari brand: merah `#f40001`, Plus Jakarta Sans, JetBrains Mono.

## Konsep

Situs company profile dibaca seperti lembar logbook pelayaran: latar laut dalam, kertas sand terang, garis tipis, nomor bab di kolom kiri, foto persegi tegas dengan tanda sudut merah, dan tipografi besar ringan mixed-case. Setiap section adalah bab dari satu cerita: siapa perusahaan, armada seperti apa, apa yang dikerjakan, bagaimana cara kerja, mengapa Sungai Mahakam penting, siapa klien, bagaimana menghubungi.

## Token warna

| Token | Nilai | Pakai |
|---|---|---|
| `--color-abyss` | `#04141f` | Hero, navbar scrolled, konteks, kontak, footer |
| `--color-ink` | `#0a2230` | Section armada |
| `--color-sand` | `#f4f1e9` | Pita angka, layanan, klien |
| `--color-navy-950` | `#07101f` | Teks utama di latar terang |
| `--color-white` | `#ffffff` | Latar terang, teks di latar gelap |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang |
| `--color-steel-300` | `#cbd5e1` | Teks sekunder di latar gelap |
| `--color-brand` | `#f40001` | Kata aksen judul besar, angka besar, garis, bentuk |
| `--color-brand-strong` | `#c50000` | Teks kecil merah di latar terang, tombol utama |
| `--color-brand-dark` | `#9c0000` | Hover tombol |
| `--color-red-on-dark` | `#ff9b9b` | Teks kecil merah di latar gelap |
| `--color-line` | `rgba(4,20,31,.16)` | Garis tipis di latar terang |
| `--color-line-dark` | `rgba(244,241,233,.16)` | Garis tipis di latar gelap |

Aturan kontras: teks kecil merah di latar terang memakai `brand-strong`, di latar gelap memakai `red-on-dark`. `brand` dan `red-on-dark` untuk teks di atas 24px.

## Tipografi

- Heading: Plus Jakarta Sans weight 300 (light), mixed-case, tracking -0.035em. Kata aksen weight 400 warna `brand`.
- Body: 15 sampai 17px, line-height 1.7.
- Label bab dan data: JetBrains Mono 10 sampai 11px, uppercase, tracking 0.08em sampai 0.18em.
- Tidak ada heading uppercase. Tidak ada kicker di atas judul; rel bab ada di kolom kiri terpisah.

## Bentuk dan komponen

- Sudut tegas (rounded-none) untuk tombol, input tidak ada, foto, dan panel. Tanpa pill, tanpa kartu membulat, tanpa bayangan kartu.
- `.btn-primary` merah solid; `.btn-secondary` outline navy; `.btn-inverse` outline putih; `.btn-light` putih untuk latar gelap.
- `.chapter-label` untuk nomor bab dan label.
- `.photo-frame` memberi tanda sudut merah pada bingkai foto persegi.
- `.text-link` / `.text-link-dark` untuk tautan dengan panah.
- Rel bab: grid `lg:grid-cols-[180px_1fr]`; kolom kiri `sticky top-24`.

## Navbar

- Fixed di atas. Di posisi paling atas: transparan di atas hero gelap, tinggi 76px, isi `.shell` max-w 1320px.
- Setelah scroll lebih dari 24px: latar `abyss` solid, garis bawah `line-dark`, tinggi mengecil ke 56px, dan garis progres merah setebal 1px di tepi bawah mengikuti posisi scroll.
- Logo: kotak merah 10px + "Bunga Teratai" putih + mono "SAMARINDA · SEJAK 1994". CTA merah kotak "Hubungi kami".
- Link nav putih 75% hover putih: Beranda, Tentang, Armada, Layanan, Kontak.
- Mobile: tombol kotak 44px; panel dropdown `bg-abyss` di bawah bar, tautan besar ringan dengan nomor mono 01 sampai 05. Escape menutup dan mengembalikan fokus. Panel tidak menutup bar.

## Struktur cerita

### Hero `#beranda` (abyss)

- Kiri: label mono koordinat `Samarinda, Kalimantan Timur / 0°30′S · 117°09′E` dengan kotak merah; H1 light "Pelayaran yang berangkat dari Samarinda." dengan baris aksen merah; subjudul naratif; CTA "Hubungi via WhatsApp" dan text link "Kenali perusahaan" ke `#tentang`; meta baris tiga fakta: Berdiri 1994, Armada 39 kapal, Basis Samarinda.
- Kanan: foto kapal persegi tinggi 360 sampai 600px dengan `.photo-frame` tanda sudut merah, caption mono uppercase di bawah, rata kanan.
- Garis horizontal tipis dekoratif dengan titik merah di latar.

### StatsStrip (sand)

- Header mono: kiri "Ringkasan armada", kanan "Samarinda · Sejak 1994".
- Enam angka besar light: 39 (merah), 18, 18, 2, 1, 1994. Label mono uppercase steel-600. Garis vertikal tipis antar sel di desktop. `<dt>` sebelum `<dd>`, urutan visual `flex-col-reverse`.

### Bab 01 Tentang `#tentang` (putih)

- Rel kiri "01 — Perusahaan".
- H2 "Perusahaan pelayaran yang tumbuh dari Samarinda." Dua paragraf, daftar fakta bergaris (Didirikan, Grup usaha, Fokus), tautan PT Syukur Bersaudara.
- Kanan: foto penumpang persegi dengan bingkai `.photo-frame` dan caption mono.

### Bab 02 Armada `#armada` (ink)

- Rel kiri "02 — Armada" mode gelap.
- H2 "39 kapal, dikelola sendiri." Intro empat jenis kapal.
- Empat baris ledger dengan garis tipis: nomor mono merah, angka besar light (18, 18, 2, 1) dengan satuan unit, nama jenis, deskripsi peran, rentang tahun.
- Paragraf penutup tentang satu koordinasi.
- Tanpa nama per kapal, tanpa filter, tanpa daftar memanjang.

### Bab 03 Layanan `#layanan` (sand)

- Rel kiri "03 — Layanan".
- H2 "Empat pekerjaan, yang saling menopang." Empat baris layanan: judul kiri, deskripsi kanan, tautan galangan.

### Bab 04 Cara kerja (putih)

- Rel kiri "04 — Cara kerja".
- H2 "Dari percakapan pertama ke jadwal berangkat." Empat kolom dengan garis atas navy, nomor mono merah, judul, deskripsi. CTA outline navy "Sampaikan kebutuhan Anda".

### Bab 05 Konteks `#lapangan` (abyss)

- Rel kiri "05 — Konteks" mode gelap.
- Kiri: H2 "Jadwal mengikuti irama Sungai Mahakam." Dua paragraf.
- Kanan dipisah garis vertikal: `±200` light merah besar, label, sumber mono.

### Bab 06 Klien (sand)

- Rel kiri "06 — Klien".
- Kiri: H2 ringan dan intro. Kanan: lima nama klien dalam baris bergaris dengan garis merah pendek.

### Bab 07 Kontak `#kontak` (abyss)

- Rel kiri "07 — Kontak" mode gelap.
- H2 "Mari bicara soal pengiriman Anda." Intro.
- Kiri: label "Pilih topik pembicaraan", lima baris tautan WhatsApp dengan garis tipis dan panah kanan; hover merah.
- Kanan: label "Kantor", alamat, lalu label WhatsApp dan nomor besar light.
- Tanpa form, tanpa input, tanpa backend.

### Footer (abyss)

- Tiga kolom: identitas dan tagline, navigasi, alamat plus koordinat desimal dan WhatsApp. Baris hak cipta mono.

## Input, motion, aksesibilitas

- Tanpa form, input, fetch, XHR, cookie, storage, analytics. WhatsApp lewat `waLink`; semua tautan keluar `target="_blank" rel="noopener noreferrer"`.
- Reveal untuk heading dan blok konten utama; reduced motion langsung menampilkan; print memaksa terlihat.
- Fokus keyboard outline 2px; `on-dark` memakai `red-on-dark`. Semua target sentuh minimal 44px.
- Skip link, heading berurutan, gambar punya `alt`, width, height, logo memakai `alt=""` dekoratif dengan nama aksesibel yang memuat teks terlihat.
- QA memeriksa input lockdown, template WhatsApp, 4 kelompok armada, tidak ada nama kapal per unit, navbar mengecil + garis progres, anchor, keyboard, overflow 320/390/1440, reduced motion, aset, anggaran ukuran.

## Anggaran dan hasil

- JS maksimal 90 KB gzip, CSS maksimal 30 KB gzip, font maksimal 200 KB, hero maksimal 250 KB.
- Terukur 2026-12-27: Lighthouse mobile 100/100/100/100; LCP 0,8 dtk; CLS 0; TBT 53 ms; transfer 340 KiB. Build gzip: JS 76,6 KB; CSS 11,4 KB; font 138,3 KB; hero 47 KB.
