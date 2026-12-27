# Desain Opsi 2: PT Bunga Teratai — "Arus Mahakam"

Status: Opsi 2 di branch `opsi-2`, worktree `D:\ICHSAN\Prototype\Compro-BT-opsi2`. Alternatif dari Opsi 1 (branch `feat/compro-bt`). Palet merah mengikuti syukurbersaudara.id, layout dinamis, copy storytelling.

## Konsep

Situs web company profile maritime yang terang dan hidup. Latar putih dan ice, navy untuk kedalaman, merah sebagai aksen utama. Bentuk lengkung dan gelombang menjadi benang merah: wave divider antar-section, foto bermasker lengkung, foto lingkaran bertumpuk, angka besar melayang di pita navy, garis rute putus-putus melengkung, tombol pill. Tidak ada kartu kotak, tidak ada grid kotak, tidak ada dark-tech editorial.

## Token warna

| Token | Nilai | Pakai |
|---|---|---|
| `--color-navy` | `#0B2A40` | Judul, teks utama, pita armada, konteks |
| `--color-navy-deep` | `#071D2E` | Overlay hero, footer |
| `--color-ice` | `#F3F5F8` | Latar section lembut, pill klien |
| `--color-white` | `#ffffff` | Latar utama, teks di latar gelap |
| `--color-steel-600` | `#475569` | Teks sekunder di latar terang |
| `--color-steel-300` | `#CBD5E1` | Teks sekunder di latar gelap |
| `--color-brand` | `#F40001` | Kata aksen judul besar, angka besar, garis, bentuk dekoratif |
| `--color-brand-strong` | `#C50000` | Tombol utama, teks kecil merah di latar terang, latar kontak |
| `--color-brand-dark` | `#9C0000` | Hover tombol |
| `--color-brand-soft` | `#FFF1F1` | Blob lembut, aksen judul di section merah |
| `--color-red-on-dark` | `#FF9B9B` | Teks kecil merah di latar navy |
| `--color-line` | `rgba(11,42,64,.14)` | Garis di latar terang |
| `--color-line-dark` | `rgba(255,255,255,.18)` | Garis di latar gelap |
| `--shadow-float` | `0 24px 60px -28px rgba(11,42,64,.4)` | Navbar pill, foto lingkaran, tombol topic |

## Tipografi

- Display: Barlow Condensed 700 dan 800, uppercase, tracking dekat 0.01em, line-height 0.88 sampai 0.95. Dipakai untuk H1, H2, angka besar, nama jenis kapal, tombol nav.
- Body: Plus Jakarta Sans 15 sampai 17px, line-height 1.7.
- Label: JetBrains Mono 10 sampai 11px uppercase tracking lebar untuk kredit, label data, sumber.

## Navbar

- Fixed di atas. Di posisi paling atas transparan di atas foto hero, teks putih, logo wordmark "BUNGA TERATAI" Barlow Condensed 800 dengan tanda gelombang merah SVG dan subjudul mono "SAMARINDA · PELAYARAN".
- Setelah scroll lebih dari 32px: pill putih mengambang `rounded-full`, tinggi 64px, lebar maksimal 1180px, `shadow-float`, teks navy. Transisi 300ms. Elemen bar memiliki `data-navbar`.
- Nav links Barlow Condensed uppercase: Beranda, Tentang, Armada, Layanan, Kontak. CTA pill merah "Hubungi kami".
- Mobile: tombol bulat 44px; panel putih `rounded-[1.75rem]` muncul di bawah bar, tautan Barlow Condensed uppercase 20px, Escape menutup dan mengembalikan fokus.

## Struktur cerita

### Hero `#beranda`

- Foto full-bleed tugboat SYUKUR 78 milik grup (`tug.webp` dengan srcset 900w dan 1152w) dengan overlay gradien navy di kiri, caption mono kanan bawah.
- H1 "Dari Sungai Mahakam, ke pelabuhan tujuan." baris kedua merah. Subjudul cerita sejak 1994.
- CTA pill merah "Hubungi via WhatsApp" dan text link "Baca cerita kami" ke `#tentang`.

### StatsStrip

- Wave putih-naik dari hero (Wave fill navy-deep di atas section putih).
- Enam angka Barlow Condensed besar: 39 (merah), 18, 18, 2, 1, 1994, label mono. Garis vertikal tipis di desktop. `<dt>` sebelum `<dd>`, urutan visual dibalik.

### Tentang `#tentang` (ice)

- Wave dari putih. Judul "Berawal dari Samarinda, tumbuh bersama sungai."
- Dua paragraf cerita, tiga pill fakta (Berdiri 1994, Samarinda Kaltim, Grup PT Syukur Bersaudara), tautan galangan.
- Kanan: foto `tug-docking.webp` bermasker `rounded-[3rem_8rem_3rem_8rem]`, lingkaran merah solid di belakang sudut kanan atas, caption mono.

### Armada `#armada` (navy)

- Wave dari ice. Judul "39 kapal, satu tim di air."
- Empat kelompok dalam grid 4 kolom bertingkat (`lg:translate-y-10` pada kolom genap), angka Barlow Condensed sangat besar, titik merah, label "unit", nama jenis, satu kalimat peran. Tanpa nama per kapal, HP, GT, atau tahun.
- Dekorasi ring merah dan blob merah tipis. Paragraf penutup di bawah.

### Layanan `#layanan` (putih)

- Wave dari navy. Kiri: foto kapal penumpang `hero.webp` bermasker lengkung `rounded-[6rem_2.5rem_6rem_2.5rem]` dengan foto lingkaran `boarding.webp` bertumpuk di kanan bawah. Kanan: judul "Yang kami kerjakan, di air dan di galangan.", intro cerita, empat layanan dengan titik merah dan garis tipis, tautan galangan.

### Cara kerja (ice)

- Wave dari putih. Judul "Dari percakapan pertama ke jadwal berangkat."
- Empat langkah dengan lingkaran merah bernomor, kolom genap bergeser turun di desktop, garis rute putus-putus melengkung SVG di belakang. CTA outline navy.

### Konteks `#lapangan` (navy)

- Wave dari ice. Kiri: judul "Sungai menentukan jadwal, kami menyesuaikan diri." dan dua paragraf.
- Kanan: angka `±200` merah besar dengan ring merah di belakang, label, sumber mono.

### Klien (putih)

- Wave dari navy. Judul "Klien kami, pengirim batu bara dan logistik." dan lima nama dalam pill ice berborder.

### Kontak `#kontak` (merah)

- Wave dari putih. Latar `brand-strong`, lingkaran navy besar di kanan bawah, ring putih tipis di kiri.
- Kiri: judul "Mari bicara soal pengiriman Anda." dengan aksen `brand-soft`, intro, lalu lima topik WhatsApp sebagai pill putih dengan panah, hover navy.
- Kanan: alamat, nomor WhatsApp Barlow Condensed besar putih. Tanpa form.

### Footer (navy-deep)

- Wave merah dari kontak. Tiga kolom: identitas, navigasi, alamat dan WhatsApp. Baris hak cipta mono.

## Input, motion, aksesibilitas

- Tanpa form, input, fetch, XHR, cookie, storage, analytics. WhatsApp lewat `waLink`, tautan luar `target="_blank" rel="noopener noreferrer"`.
- Reveal headline dan blok; hero scale halus; reduced motion dan print menampilkan semua; wave dan dekorasi `aria-hidden`.
- Kontras AA, fokus keyboard terlihat, target sentuh minimal 44px, skip link, heading berurutan, gambar punya alt, width, height. Logo `aria-label` memuat teks terlihat.
- QA memeriksa input lockdown, template WhatsApp, 4 kelompok armada tanpa nama kapal, navbar pill saat scroll, anchor, keyboard, overflow 320/390/1440, reduced motion, aset, anggaran ukuran.
- check-data memeriksa 39 kapal, statistik, 4 kelompok armada, template sama dengan `docs/CONTENT.md`, larangan kata dan nama kapal.

## Anggaran dan hasil

- JS maksimal 90 KB gzip, CSS maksimal 30 KB gzip, font maksimal 200 KB, hero maksimal 250 KB.
- Terukur 2026-12-27: Lighthouse mobile 99/100/100/100; LCP 2,1 dtk; CLS 0,016; TBT 3 ms; transfer 373 KiB. Build gzip: JS 77,0 KB; CSS 12,2 KB; font 182,1 KB; tug.webp 141 KB (900w 74 KB).
