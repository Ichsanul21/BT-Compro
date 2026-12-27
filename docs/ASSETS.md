# Aset visual PT Bunga Teratai

Aturan: hanya foto kapal milik PT Bunga Teratai atau foto yang menampilkan kapal PT Bunga Teratai. Setiap foto wajib punya sumber, fotografer atau penerbit, dan status lisensi. Foto berstatus `pending` boleh dipakai di prototipe lokal, tidak boleh ikut produksi.

Status lisensi:

- `cleared`: izin tertulis atau milik klien sendiri.
- `pending`: kandidat dari internet, belum ada izin.
- `placeholder`: bukan foto asli, diberi label jelas.

## Peringatan hak cipta

Foto dari media (ANTARA, Tempo, Media Kaltim, Radar, Tribun) dan dari akun Instagram pihak lain dilindungi hak cipta penerbit atau fotografer. Mengambil dari Google untuk prototipe masih menimbulkan risiko bila situs tayang publik. Sebelum produksi, pilih satu: minta izin tertulis dan cantumkan kredit, ganti dengan foto kiriman klien, atau hapus.

## Logo dan identitas

- Logo vektor resmi: belum ada. Jangan digenerate.
- Sementara: wordmark teks "Bunga Teratai" dengan Plus Jakarta Sans, seperti di `docs/DESIGN.md`.
- Favicon dan ikon app: inisial teks "BT" di atas latar navy atau paper, dibuat script. Ini penanda sementara, bukan logo resmi.
- Font: Plus Jakarta Sans dan JetBrains Mono, SIL Open Font License, lewat `@fontsource-variable`.
- Ikon antarmuka: Lucide (`lucide-react`), lisensi ISC. Dipakai hanya untuk menu dan WhatsApp.

## Alur aset

1. Daftar sumber foto kandidat ada di `scripts/fetch-assets.mjs` (array `photos`: id, URL gambar, nama file, lebar target, kualitas WebP).
2. `npm run assets` mengunduh ke folder cache sementara, mengonversi dengan `sharp` ke `public/images/<nama>.webp`, lalu menghapus cache.
3. Setiap foto yang masuk `public/images/` wajib ditambahkan ke tabel `CREDITS.md` dengan status lisensi.
4. `npm run assets` juga membuat `favicon.png`, `apple-touch-icon.png`, dan `icon-512.png` dari inisial teks.
5. `npm run og` membuat `public/og-image.jpg` 1200x630. Butuh dev server berjalan.

Hero dan gambar di halaman merujuk file di `/images/<nama>.webp` dengan `width`, `height`, dan `alt`. Bila file belum ada, komponen `Media` merender blok placeholder berlabel `[FOTO: deskripsi]` dengan rasio tetap, bukan gambar stok kapal lain.

## Daftar foto kandidat

| ID | Subjek | Sumber | Kredit | Status | Catatan |
|---|---|---|---|---|---|
| prince-soya-mudik | KM Prince Soya, penumpang naik di Pelabuhan Samarinda, Maret 2026 | Media Kaltim, https://mediakaltim.com/arus-mudik-jalur-laut-samarinda-ramai-kapal-prince-soya-angkut-1-750-penumpang | Dimas / Media Kaltim | pending | Perlu izin penerbit |
| prince-soya-radar | KM Prince Soya, penumpang memasuki kapal, Maret 2026 | Radar Media, https://radarmedia.id/arus-mudik-di-pelabuhan-samarinda-penumpang-kapal-capai-1-750-orang | Dimas / MKN / Radar Media Network | pending | URL gambar langsung: https://radarmedia.id/wp-content/uploads/2026/03/PHOTO-2026-03-16-00-26-46-scaled.jpg |
| prince-soya-parepare | KM Prince Soya bertolak dari Parepare dibantu TB Hector 178, Desember 2026 | Tribun Parepare, https://makassar.tribunnews.com/parepare/1861812/angin-kencang-dan-gelombang-tinggi-di-parepare-km-prince-soya-tetap-berlayar-ke-samarinda | Tribun Parepare | pending | Perlu izin penerbit |
| prince-soya-2013 | Penumpang tidur di geladak KM Prince Soya, 2013 | Tempo / ANTARA, https://statik.tempo.co/data/2013/08/04/id_208059/208059_650.jpg | ANTARA / Amirullah | pending | Foto lama, bukan untuk hero |
| tb-syukur-28-iki | TB Syukur 28 docking repair di IKI Shipyard Makassar, April 2026 | Instagram IKI Shipyard, https://www.instagram.com/p/DWlQsKokZ28 | PT Industri Kapal Indonesia (Persero) | pending | Perlu izin IKI |
| ptbt-maps | Foto profil Google Maps PT. Bunga Teratai | Google Maps listing | belum diketahui | pending | Periksa satu per satu, jangan pakai sebelum jelas pemiliknya |

## Foto yang masih dicari

Prioritas untuk dipilih klien atau diambil dengan izin:

1. Hero: tugboat menarik tongkang di Sungai Mahakam, udara atau dari kapal lain, lanskap, minimal 2400px.
2. Dek tongkang bermuatan batu bara, udara.
3. Detail tugboat: haluan, nama kapal, atau mesin.
4. KM Prince Soya bersandar di Pelabuhan Samarinda.
5. Galangan PT Syukur Bersaudara.
6. Kru atau operasi bongkar muat.

Kebutuhan teknis: lebar 1600 sampai 2400px, rasio utama 3:2 dan 16:9, format sumber JPG atau PNG. Script mengekspor WebP kualitas 76 sampai 82. Hero maksimal 250 KB.

## Aturan kredit dan QA

- Format baris di `CREDITS.md`: nama file, sumber atau tautan, fotografer atau penerbit, status lisensi.
- `npm run qa` gagal bila ada file di `public/images/` yang tidak tercantum di `CREDITS.md`.
- Gambar yang dirender wajib punya `alt` deskriptif dan atribut `width` serta `height`.
- Tanpa foto insiden kebakaran, evakuasi, atau berita kecelakaan.
- Tanpa foto kapal perusahaan lain sebagai gambar utama.

## Peta dan grafis

- Peta rute di section `#rute` adalah SVG buatan sendiri di komponen React, bukan tangkapan layar Google Maps. Posisi pelabuhan disederhanakan dan diberi label.
- Tanpa ikon stok selain Lucide untuk menu dan WhatsApp.
- Garis sinyal merah, marquee, dan pola lain dibuat dengan CSS, tanpa file gambar tambahan.
