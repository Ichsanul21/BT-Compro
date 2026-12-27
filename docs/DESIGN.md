# Desain Opsi 2: PT Bunga Teratai â€” "Arus Mahakam" (v5)

Status: Opsi 2 di branch `opsi-2`, worktree `D:\ICHSAN\Prototype\Compro-BT-opsi2`. Alternatif dari Opsi 1 (`feat/compro-bt`). Latar cream hampir putih, merah cherry hanya untuk highlight dan transisi wave berlapis, copy storytelling.

## Palet

Palet resmi diambil dari referensi warna pemilik proyek. Tidak ada warna lain di luar lima warna ini dan turunan opasitasnya:

| Token | Nilai | Pakai |
|---|---|---|
| `--color-cherry` | `#9A0002` | Teks utama, heading, tombol, highlight, layer wave |
| `--color-cherry-dark` | `#7A0002` | Hover tombol, layer wave, dekorasi |
| `--color-punchy` | `#DD3A44` | Aksen judul besar, angka highlight, layer wave, titik |
| `--color-lemonade` | `#FFB3B1` | Pill klien, hover nav, dekorasi, aksen di tombol cherry, layer wave |
| `--color-cream` | `#F8F8FF` | Latar semua section, navbar, pill, teks di tombol cherry, dasar wave |
| `--color-line` | `rgba(154,0,2,.18)` | Garis tipis di latar cream |
| `--color-line-red` | `rgba(239,230,222,.28)` | Garis tipis di latar cherry |

Kontras: cream di cherry lebih dari 8:1; lemonade di cherry lebih dari 5:1; cherry di cream lebih dari 8:1; punchy di cream sekitar 4,1:1 hanya untuk teks besar minimal 24px, garis, dan bentuk. Teks kecil di latar terang memakai cherry atau cherry/75. Merah tidak dipakai sebagai latar section penuh, hanya untuk highlight dan transisi.

## Tipografi

Plus Jakarta Sans untuk heading dan body, JetBrains Mono hanya label kecil. Heading semibold (600), mixed-case, tracking -0.035em sampai -0.04em. Tanpa uppercase, tanpa condensed.

## Navbar

Pill cream mengambang (`rounded-full`, bg cream, `shadow-soft`, `data-navbar`). Tinggi 72px dan lebar maksimal 1280px di atas; mengecil ke 64px dan 1180px setelah scroll lebih dari 32px. Kiri logo gelombang cherry SVG + "Bunga Teratai". Tengah Beranda, Tentang, Armada, Layanan, Kontak. Kanan CTA cherry "Hubungi kami". Mobile panel cream `rounded-[1.75rem]`.

## Transisi

`src/components/Transition.tsx`, 4 varian (ribbons, sweep, dip, scallop), 2 sampai 4 layer. Layer memakai warna palet: lemonade, punchy, cherry, cherry-dark, dan warna latar section berikutnya (cream/cherry) sebagai layer bawah. Animasi `wave-drift` horizontal 13 sampai 23 detik, layer 104% lebar. Wrapper wave diperpanjang 6px melewati tepi bawah section dan section memakai `overflow-x-clip`, sehingga layer bawah tertutup latar section berikutnya tanpa garis sambungan. Berhenti di reduced motion dan print.

| Batas | Varian | Layer (atas ke bawah) |
|---|---|---|
| Hero ke Stats | ribbons | punchy, cherry, cherry-dark, cream |
| Stats ke Tentang | dip | punchy, cream |
| Tentang ke Armada | ribbons | lemonade, punchy, cherry-dark, cherry |
| Armada ke Layanan | scallop | lemonade, punchy, cream |
| Layanan ke Cara kerja | sweep | cherry, cream |
| Cara kerja ke Konteks | sweep flip | cherry-dark, cream |
| Konteks ke Klien | dip flip | punchy, cream |
| Klien ke Kontak | ribbons flip | lemonade, punchy, cherry-dark, cherry |
| Kontak ke Footer | sweep | punchy, cream |

## Section

### Hero `#beranda`

- Hero berupa kartu besar bersudut bulat (`rounded-[1.75rem]`/`2.25rem`) dengan border dan shadow lembut, sejajar dengan navbar. Kiri teks, kanan foto `tug.webp` dengan tepi kiri organik (clip-path) seperti sobekan kertas. Di mobile foto berada di bawah teks dengan tepi atas organik. Tanpa caption pill.
- H1 semibold mixed-case dua baris "Dari Sungai Mahakam, ke pelabuhan tujuan." dengan baris aksen punchy. Subjudul cerita. CTA pill cherry "Hubungi via WhatsApp" dan text link "Baca cerita kami". Di bawahnya tiga kartu pintasan kecil: Armada, Layanan, Kontak.

### StatsStrip (cream)

- Konten ditengahkan vertikal di antara wave hero dan wave menuju tentang. Enam angka semibold (39 punchy, 18, 18, 2, 1, 1994 cherry), label mono cherry/70, garis vertikal tipis.

### Tentang `#tentang` (cream)

- Judul "Berawal dari Samarinda, tumbuh bersama sungai." Dua paragraf, pill fakta, tautan galangan. Foto `tug-docking.webp` bermasker lengkung asimetris, lingkaran punchy, caption mono.

### Armada `#armada` (cream)

- Latar cream, teks cherry. Empat kelompok angka punchy besar bertingkat, label cherry, deskripsi peran cherry/75. Hanya jenis dan jumlah; tanpa nama per kapal atau spesifikasi.

### Layanan `#layanan` (cream)

- Dua kolom. Kiri sticky (`lg:sticky lg:top-28`) berisi foto kapal penumpang bermasker lengkung + lingkaran boarding bertumpuk. Kanan judul "Yang kami kerjakan, di air dan di galangan.", intro, empat layanan dengan titik punchy dan garis tipis, tautan galangan.

### Cara kerja (cream)

- Grid 4 kolom rapi. Tiap kolom garis atas tipis, lingkaran cherry bernomor, judul, deskripsi. CTA outline cherry.

### Konteks `#lapangan` (cream)

- Kiri judul "Sungai menentukan jadwal, kami menyesuaikan diri." dan dua paragraf. Kanan angka `Â±200` cherry besar, label, sumber mono, ring punchy.

### Klien (cream)

- Judul "Klien kami, pengirim batu bara dan logistik." dan lima nama dalam pill lemonade.

### Kontak `#kontak` (cream)

- Satu tombol accordion cherry `Pilih topik pembicaraan` dengan ikon dan chevron lemonade (`aria-expanded`, `aria-controls="topic-panel"`, `data-topics-toggle`). Saat dibuka, panel menampilkan lima pill cream berborder topik WhatsApp dengan animasi `accordion-in`; link ada di DOM dengan atribut `hidden` saat tertutup.
- Kanan: alamat cherry dan nomor WhatsApp besar punchy. Dekorasi lingkaran lemonade dan ring cherry.

### Footer (cream)

- Tiga kolom, teks cherry dan cherry/75, garis tipis, baris hak cipta mono.

## Verifikasi

- QA: input lockdown, template WhatsApp, 4 kelompok armada tanpa nama kapal, accordion kontak buka/tutup, navbar pill mengecil, anchor, keyboard, overflow 320/390/1440, reduced motion termasuk wave, aset, anggaran.
- check-data: 39 kapal, statistik, 4 kelompok, template sama dengan `docs/CONTENT.md`, larangan kata dan nama kapal.
