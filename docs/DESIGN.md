# Desain Opsi 2: PT Bunga Teratai — "Arus Mahakam" (v4)

Status: Opsi 2 di branch `opsi-2`, worktree `D:\ICHSAN\Prototype\Compro-BT-opsi2`. Alternatif dari Opsi 1 (`feat/compro-bt`). Terang, hangat, merah kuat, transisi wave beranimasi, copy storytelling.

## Palet

| Token | Nilai | Pakai |
|---|---|---|
| `--color-ink` | `#3B2D2D` | Teks utama, heading |
| `--color-ink-soft` | `#6F6060` | Teks sekunder di latar terang |
| `--color-white` | `#FFFFFF` | Latar section, pill |
| `--color-cream` | `#FDF8F4` | Latar tentang, cara kerja, klien, footer, dasar wave |
| `--color-brand` | `#F40001` | Aksen judul besar, angka, tombol, layer wave |
| `--color-brand-strong` | `#C50000` | Tombol, teks kecil merah, latar armada dan kontak |
| `--color-brand-dark` | `#9C0000` | Hover tombol, layer wave |
| `--color-brand-soft` | `#FFF1F1` | Hover nav, aksen di latar merah |
| `--color-on-red-soft` | `#FFE0DC` | Teks sekunder di latar merah |
| `--color-line` | `rgba(59,45,45,.14)` | Garis di latar terang |
| `--color-line-red` | `rgba(255,255,255,.25)` | Garis di latar merah |

Tidak ada navy, hitam, atau pastel pink/peach/rose. Latar hanya putih, krem, dan merah `brand-strong`. Teks putih di merah 6,2:1; `on-red-soft` di merah 5,0:1; `brand` hanya untuk teks minimal 24px atau bentuk.

## Tipografi

Plus Jakarta Sans untuk heading dan body, JetBrains Mono hanya label kecil. Heading semibold (600), mixed-case, tracking -0.035em sampai -0.04em. Tanpa uppercase, tanpa condensed, tanpa Barlow.

## Navbar

Pill putih mengambang (`rounded-full`, bg putih, `shadow-soft`, `data-navbar`). Tinggi 72px, lebar maksimal 1280px di atas; mengecil ke 64px dan 1180px setelah scroll lebih dari 32px. Kiri logo gelombang merah SVG + "Bunga Teratai". Tengah Beranda, Tentang, Armada, Layanan, Kontak. Kanan CTA merah "Hubungi kami". Mobile panel putih `rounded-[1.75rem]`.

## Transisi

`src/components/Transition.tsx`, 4 varian (ribbons, sweep, dip, scallop), 2 sampai 4 layer. Semua layer berwarna merah (`brand`, `brand-strong`, `brand-dark`) atau warna latar berikutnya (putih/krem/brand-strong). Animasi `wave-drift` horizontal 13 sampai 23 detik, layer 104% lebar agar tidak ada celah, wrapper `-bottom-px` agar tidak ada garis sambungan. Berhenti di reduced motion dan print.

| Batas | Varian | Layer |
|---|---|---|
| Hero ke Stats | ribbons | brand, brand-strong, brand-dark, white |
| Stats ke Tentang | dip | brand-strong, cream |
| Tentang ke Armada | ribbons | brand, brand-strong, brand-dark, brand-strong |
| Armada ke Layanan | scallop | brand, brand-strong, white |
| Layanan ke Cara kerja | sweep | brand, cream |
| Cara kerja ke Konteks | sweep flip | brand-strong, white |
| Konteks ke Klien | dip flip | brand, cream |
| Klien ke Kontak | ribbons flip | brand, brand-strong, brand, brand-strong |
| Kontak ke Footer | sweep | brand, cream |

## Section

### Hero `#beranda`

- Foto `tug.webp` full-bleed, wrapper digeser ke kanan 7% dan skala 1.04 di desktop agar kapal terlihat; mobile `object-position` 64%. Overlay gradien krem lembut dari kiri. Tanpa caption pill.
- H1 semibold mixed-case "Dari Sungai Mahakam, ke pelabuhan tujuan." dengan baris aksen merah. Subjudul cerita. CTA pill merah "Hubungi via WhatsApp" dan text link "Baca cerita kami".

### StatsStrip

- Latar putih. Konten ditengahkan vertikal dengan `min-h` dan padding seimbang di antara wave hero di atas dan wave menuju tentang di bawah. Enam angka semibold (39 merah, 18, 18, 2, 1, 1994), label mono.

### Tentang `#tentang` (cream)

- Judul "Berawal dari Samarinda, tumbuh bersama sungai." Dua paragraf, pill fakta, tautan galangan. Foto `tug-docking.webp` bermasker lengkung asimetris, lingkaran merah, caption mono.

### Armada `#armada` (merah)

- Latar `brand-strong`, teks putih. Empat kelompok angka besar bertingkat, deskripsi peran. Hanya jenis dan jumlah; tanpa nama per kapal atau spesifikasi.

### Layanan `#layanan` (putih)

- Dua kolom. Kiri sticky (`lg:sticky lg:top-28`) berisi foto kapal penumpang bermasker lengkung + lingkaran boarding bertumpuk, mengikuti scroll agar tidak ada ruang kosong. Kanan judul "Yang kami kerjakan, di air dan di galangan.", intro, empat layanan dengan titik merah dan garis tipis, tautan galangan.

### Cara kerja (cream)

- Grid 4 kolom rapi tanpa garis melengkung di belakang teks. Tiap kolom garis atas tipis, lingkaran merah bernomor, judul, deskripsi. CTA outline merah.

### Konteks `#lapangan` (putih)

- Kiri judul "Sungai menentukan jadwal, kami menyesuaikan diri." dan dua paragraf. Kanan angka `±200` merah, label, sumber mono.

### Klien (cream)

- Judul "Klien kami, pengirim batu bara dan logistik." dan lima nama dalam pill putih berborder.

### Kontak `#kontak` (merah)

- Satu tombol accordion putih `Pilih topik pembicaraan` dengan ikon pesan dan chevron (`aria-expanded`, `aria-controls="topic-panel"`, `data-topics-toggle`). Saat dibuka, panel menampilkan lima pill putih topik WhatsApp dengan animasi `accordion-in`; link ada di DOM dengan atribut `hidden` saat tertutup.
- Kanan: alamat dan nomor WhatsApp besar putih. Dekorasi lingkaran `brand-dark/30` dan ring putih.

### Footer (cream)

- Tiga kolom, teks ink dan ink-soft, garis tipis, baris hak cipta mono.

## Verifikasi

- QA: input lockdown, template WhatsApp, 4 kelompok armada tanpa nama kapal, accordion kontak buka/tutup, navbar pill mengecil, anchor, keyboard, overflow 320/390/1440, reduced motion termasuk wave, aset, anggaran.
- check-data: 39 kapal, statistik, 4 kelompok, template sama dengan `docs/CONTENT.md`, larangan kata dan nama kapal.
- Terukur 2026-12-27: Lighthouse mobile 99/100/100/100; LCP 2,0 dtk; CLS 0,009; TBT 12 ms; transfer 329 KiB. Build gzip: JS 77,4 KB; CSS 12,1 KB; font 138,3 KB; tug.webp 141 KB (900w 74 KB).
