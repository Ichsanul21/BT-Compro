# Desain Opsi 2: PT Bunga Teratai — "Arus Mahakam" (v3)

Status: Opsi 2 di branch `opsi-2`, worktree `D:\ICHSAN\Prototype\Compro-BT-opsi2`. Alternatif dari Opsi 1 (`feat/compro-bt`). Palet merah mengikuti syukurbersaudara.id, terang dan hangat, transisi berlapis beranimasi, copy storytelling.

## Konsep

Situs company profile maritime yang terang, hangat, dan mengalir. Latar putih, krem, blush, peach, rose. Merah menjadi aksen utama dan latar dua section kunci. Tanpa navy, tanpa hitam, tanpa tipografi kaku. Transisi antar-section berupa layered waves yang bergerak pelan dan berganti varian, terinspirasi referensi gelombang berlapis.

## Token warna

| Token | Nilai | Pakai |
|---|---|---|
| `--color-ink` | `#3B2D2D` | Teks utama, heading |
| `--color-ink-soft` | `#6F6060` | Teks sekunder di latar terang |
| `--color-white` | `#FFFFFF` | Latar section, pill |
| `--color-cream` | `#FDF8F4` | Latar hero, tentang, footer, dasar wave |
| `--color-blush` | `#FFF1EC` | Latar cara kerja, pill klien |
| `--color-peach` | `#FFE3DA` | Latar konteks, wave |
| `--color-rose` | `#FFCFC4` | Wave, border pill, dekorasi |
| `--color-brand` | `#F40001` | Kata aksen judul besar, angka, garis, blob |
| `--color-brand-strong` | `#C50000` | Tombol, teks kecil merah di latar terang, latar armada dan kontak |
| `--color-brand-dark` | `#9C0000` | Hover tombol |
| `--color-brand-soft` | `#FFF1F1` | Hover nav, aksen di latar merah |
| `--color-on-red-soft` | `#FFE0DC` | Teks sekunder di latar merah |
| `--color-line` | `rgba(59,45,45,.14)` | Garis di latar terang |
| `--color-line-red` | `rgba(255,255,255,.25)` | Garis di latar merah |

Kontras: ink dan ink-soft di putih/krem/blush lolos AA. `on-red-soft` di `brand-strong` 5,0:1. Teks putih di `brand-strong` 6,2:1. `brand` hanya untuk teks minimal 24px atau bentuk.

## Tipografi

- Satu keluarga untuk semua heading dan body: Plus Jakarta Sans variable. Heading weight 600 (semibold), mixed-case, tracking -0.035em sampai -0.04em, `text-balance`. Tanpa uppercase, tanpa condensed, tanpa weight 800.
- Body 15 sampai 17px, line-height 1.7, warna ink-soft.
- Label kecil dan kredit: JetBrains Mono 10 sampai 11px. Tanpa Barlow Condensed.

## Navbar

- Pill putih mengambang di atas halaman, `rounded-full`, `shadow-soft`. Tinggi 72px dan lebar maksimal 1280px di atas, mengecil ke 64px dan 1180px setelah scroll lebih dari 32px. Transisi 300ms. Atribut `data-navbar`.
- Kiri: tanda gelombang merah SVG dan wordmark "Bunga Teratai" semibold 18px plus mono kecil "SAMARINDA · PELAYANAN". Tengah: nav pill hover merah muda. Kanan: CTA pill merah "Hubungi kami".
- Mobile: tombol bulat 44px, panel putih `rounded-[1.75rem]` di bawah pill.

## Transisi antar-section

Komponen `src/components/Transition.tsx` diletakkan di bawah section sebelumnya, dengan 4 varian:

- `ribbons`: empat lapis gelombang berlapis, warna bertingkat dari krem ke merah atau ke putih.
- `sweep`: dua lapis gelombang miring asimetris. Varian `flip` untuk arah cermin.
- `dip`: dua lapis lengkung dalam di tengah.
- `scallop`: tiga lapis busur berulang.

Setiap lapisan punya kelas `.wave-layer` dengan animasi `wave-drift` 13 sampai 23 detik, arah dan delay berbeda, bergeser halus 1,3% dan 3px. Layer lebih lebar 104% agar tidak ada celah. Berhenti total saat `prefers-reduced-motion` dan print.

Urutan transisi:

| Batas | Varian | Layer (atas ke bawah) |
|---|---|---|
| Hero ke Stats | ribbons | rose, peach, blush, white |
| Stats ke Tentang | dip | blush, cream |
| Tentang ke Armada | ribbons | peach, rose, brand, brand-strong |
| Armada ke Layanan | scallop | rose, peach, white |
| Layanan ke Cara kerja | sweep | peach, blush |
| Cara kerja ke Konteks | sweep flip | rose, peach |
| Konteks ke Klien | dip flip | rose, white |
| Klien ke Kontak | ribbons flip | peach, rose, brand, brand-strong |
| Kontak ke Footer | sweep | peach, cream |

Semua section punya padding bawah ekstra 160 sampai 192px agar konten tidak bertabrakan dengan wave. Tidak ada garis sambung yang patah karena wave menempel tepat di tepi bawah section.

## Struktur cerita

### Hero `#beranda`

- Foto tugboat SYUKUR 78 full-bleed, overlay gradien krem lembut dari kiri (bukan overlay gelap), caption pill putih di kanan bawah.
- H1 "Dari Sungai Mahakam, ke pelabuhan tujuan." dengan baris aksen merah. Subjudul cerita sejak 1994.
- CTA pill merah "Hubungi via WhatsApp" dan text link "Baca cerita kami".

### StatsStrip

- Latar putih. Enam angka semibold: 39 (merah), 18, 18, 2, 1, 1994. Label mono uppercase. Garis vertikal tipis di desktop.

### Tentang `#tentang` (cream)

- Judul "Berawal dari Samarinda, tumbuh bersama sungai." Dua paragraf cerita, pill fakta, tautan galangan.
- Kanan: foto `tug-docking.webp` bermasker lengkung asimetris, lingkaran merah di sudut, caption mono.

### Armada `#armada` (merah)

- Latar `brand-strong`, teks putih. Ring putih tipis dan blob rose.
- Empat kelompok, kolom genap bergeser turun: angka besar putih, titik krem, label unit, nama jenis, satu kalimat peran. Hanya jenis dan jumlah, tanpa nama per kapal atau spesifikasi.

### Layanan `#layanan` (putih)

- Kiri: foto kapal penumpang bermasker lengkung plus foto lingkaran boarding bertumpuk. Kanan: judul "Yang kami kerjakan, di air dan di galangan.", intro cerita, empat layanan dengan titik merah dan garis tipis, tautan galangan.

### Cara kerja (blush)

- Empat langkah dengan lingkaran merah, kolom genap bergeser turun, garis rute putus-putus melengkung di belakang. CTA outline merah.

### Konteks `#lapangan` (peach)

- Kiri: judul "Sungai menentukan jadwal, kami menyesuaikan diri." dan dua paragraf. Kanan: angka `±200` merah besar, label, sumber mono.

### Klien (putih)

- Judul "Klien kami, pengirim batu bara dan logistik." dan lima nama dalam pill blush.

### Kontak `#kontak` (merah)

- Lima topik WhatsApp sebagai pill putih dengan panah, hover ink. Kanan: alamat dan nomor WhatsApp besar putih. Lingkaran rose dan ring putih sebagai dekorasi.

### Footer (cream)

- Tiga kolom: identitas, navigasi, alamat dan WhatsApp. Teks ink dan ink-soft, aksen merah.

## Input, motion, aksesibilitas

- Tanpa form, input, fetch, XHR, cookie, storage, analytics. WhatsApp lewat `waLink`, tautan luar `target="_blank" rel="noopener noreferrer"`.
- Motion: wave drift berlapis, reveal heading, hero scale halus. Reduced motion dan print menampilkan semuanya statis. Semua dekorasi `aria-hidden`.
- Kontras AA, fokus keyboard, target sentuh 44px, skip link, heading berurutan, gambar punya alt, width, height. Logo `aria-label` memuat teks terlihat.
- QA: input lockdown, template WhatsApp, 4 kelompok armada tanpa nama kapal, navbar pill mengecil, anchor tidak tertutup navbar, keyboard, overflow 320/390/1440, reduced motion, aset, anggaran ukuran.
- check-data: 39 kapal, statistik, 4 kelompok armada, template sama dengan `docs/CONTENT.md`, larangan kata dan nama kapal.

## Anggaran dan hasil

- JS maksimal 90 KB gzip, CSS maksimal 30 KB gzip, font maksimal 200 KB, hero maksimal 250 KB.
- Terukur 2026-12-27: Lighthouse mobile 99/100/100/100; LCP 2,0 dtk; CLS 0,009; TBT 9 ms; transfer 329 KiB. Build gzip: JS 77,4 KB; CSS 12,1 KB; font 138,3 KB; tug.webp 141 KB (900w 74 KB).
