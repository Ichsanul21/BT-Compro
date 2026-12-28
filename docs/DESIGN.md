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

Pill cream mengambang (`rounded-full`, bg cream, `shadow-soft`, `data-navbar`). Tinggi 72px dan lebar maksimal 1280px di atas; mengecil ke 64px dan 1180px setelah scroll lebih dari 32px. Kiri logo bendera BT resmi + teks "Bunga Teratai". Tengah Beranda, Tentang, Armada, Layanan, Kontak. Kanan CTA cherry "Hubungi kami". Mobile panel cream `rounded-[1.75rem]`.

## Transisi

Komponen `src/components/Transition.tsx` menerima `seed` dan menggambar dua pita tipis bergelombang: pita lemonade pucat di belakang dan pita punchy di depan, saling menyilang seperti referensi. Bentuk tiap pita dihasilkan dari seed berbeda sehingga setiap batas section punya pola unik. Pita memakai layer 120% lebar dengan drift horizontal pelan (`wave-drift`), berhenti di reduced motion dan print. Latar transisi transparan sehingga menyatu dengan cream.

## Section

### Hero `#beranda`

- Hero berupa kartu besar bersudut bulat (`rounded-[1.75rem]`/`2.25rem`) dengan border dan shadow lembut, sejajar dengan navbar. Kiri teks, kanan foto `tug.webp` dengan tepi kiri organik (clip-path) seperti sobekan kertas. Di mobile foto berada di bawah teks dengan tepi atas organik. Tanpa caption pill.
- H1 semibold mixed-case dua baris "Dari Sungai Mahakam, ke pelabuhan tujuan." dengan baris aksen punchy. Subjudul cerita. CTA pill cherry "Hubungi via WhatsApp" dan text link "Baca cerita kami". Di bawahnya tiga kartu pintasan kecil: Armada, Layanan, Kontak.

### StatsStrip (cream)

- Konten ditengahkan vertikal di antara wave hero dan wave menuju tentang. Enam angka semibold (39 punchy, 18, 18, 2, 1, 1994 cherry), label mono cherry/70, garis vertikal tipis.

### Tentang `#tentang` (cream)

- Judul "Pelayaran Samarinda sejak 1994, melayani angkutan laut nasional." Satu paragraf profil, daftar pointer untuk legalitas dan afiliasi, serta tautan galangan. Foto `tug-docking.webp` bermasker lengkung asimetris, lingkaran punchy, caption mono.

### Visi dan Misi (cream)

- Section terpisah setelah Tentang. Kiri judul besar "Visi dan Misi." dengan garis cherry dan lingkaran dekoratif. Kanan dua kartu putih bertingkat: Visi (nomor 01, blob lemonade, ring cherry) dan Misi (nomor 02, kartu bergeser ke kanan, ring lemonade), keduanya dengan pernyataan semibold besar 28 sampai 42px.

### Armada `#armada` (cream)

- Latar cream, teks cherry. Lima kelompok angka punchy besar bertingkat, label cherry, deskripsi peran cherry/75. Hanya jenis dan jumlah; tanpa nama per kapal atau spesifikasi.

### Layanan `#layanan` (cream)

- Dua kolom. Kiri sticky (`lg:sticky lg:top-28`) berisi foto kapal penumpang bermasker lengkung + lingkaran boarding bertumpuk. Kanan judul "Yang kami kerjakan, di air dan di galangan.", intro, enam layanan dengan titik punchy dan garis tipis, tautan galangan.

### Cara kerja (cream)

- Grid 4 kolom rapi. Tiap kolom garis atas tipis, lingkaran cherry bernomor, judul, deskripsi. CTA "Sampaikan kebutuhan charter" menjadi tombol floating kanan bawah yang muncul setelah melewati section hero.

### Konteks `#lapangan` (cream)

- Kiri judul "Sungai menentukan jadwal, kami menyesuaikan diri." dan dua paragraf. Kanan angka `Â±200` cherry besar, label, sumber mono, ring punchy.

### Klien (cream)

- Judul "Dipercaya oleh pengirim batu bara dan perusahaan logistik." dan marquee dua baris infinite kiri ke kanan. Baris pertama berisi tiga klien, baris kedua dua klien, sehingga tidak ada klien yang sama tampil di kedua baris. Tiga klien memakai logo resmi berwarna asli di atas nama, dua klien memakai kartu teks. Tiap baris diduplikasi untuk loop mulus, edge fade cream, berhenti saat hover, dan menjadi grid statis saat reduced motion atau print.

### Kontak `#kontak` (cream)

- Kolom kiri: judul, WhatsApp besar punchy, dua nomor telepon kantor pusat dan cabang, serta dua email. Kolom kanan: paragraf pengantar dan tombol accordion cherry `Pilih topik pembicaraan` dengan ikon dan chevron lemonade (`aria-expanded`, `aria-controls="topic-panel"`, `data-topics-toggle`). Panel tiga topik WhatsApp (charter tongkang, charter tugboat, kapal penumpang) tampil terbuka secara default, dapat ditutup dan dibuka kembali dengan animasi `accordion-in`; link ada di DOM dengan atribut `hidden` saat tertutup.
- Alamat kantor pusat dan kantor cabang dipindahkan ke footer.

### Footer (cream)

- Empat kolom: identitas dan kontak singkat, navigasi, Kantor Pusat, serta Kantor Cabang. Teks cherry dan cherry/75, garis tipis, baris hak cipta mono.

## Verifikasi

- QA: input lockdown, template WhatsApp, 5 kelompok armada tanpa nama kapal, accordion kontak buka/tutup, navbar pill mengecil, anchor, keyboard, overflow 320/390/1440, reduced motion termasuk wave, aset, anggaran.
- check-data: 39 kapal, statistik, 5 kelompok, template sama dengan `docs/CONTENT.md`, larangan kata dan nama kapal.
