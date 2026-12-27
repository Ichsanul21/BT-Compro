# Kredit & Lisensi Aset

## Identitas

- Nama dan wordmark teks: PT Bunga Teratai. Belum ada logo vektor resmi; wordmark teks memakai Plus Jakarta Sans.
- Favicon dan ikon app: inisial teks "BT" sebagai penanda sementara, dibuat `scripts/fetch-assets.mjs`. Bukan logo resmi.
- Ikon antarmuka: [Lucide](https://lucide.dev) lewat `lucide-react` (lisensi ISC), hanya untuk menu dan WhatsApp.
- Font: Plus Jakarta Sans (SIL Open Font License 1.1) dan JetBrains Mono (SIL Open Font License 1.1), lewat `@fontsource-variable`.

## Foto

Semua foto di `public/images/` menampilkan KM Prince Soya milik PT Bunga Teratai. Sumber adalah pemberitaan media. Status lisensi `pending`: perlu izin penerbit atau fotografer sebelum produksi. Konversi ke WebP oleh `scripts/fetch-assets.mjs`.

| File lokal | Subjek | Sumber | Fotografer / Penerbit | Status |
|---|---|---|---|---|
| `hero.webp` | KM Prince Soya bertolak dari Parepare dibantu tugboat, Desember 2026 | https://makassar.tribunnews.com/parepare/1861812/angin-kencang-dan-gelombang-tinggi-di-parepare-km-prince-soya-tetap-berlayar-ke-samarinda | Tribun Parepare | pending |
| `boarding.webp` | Penumpang memasuki KM Prince Soya di Pelabuhan Samarinda, Maret 2026 | https://radarmedia.id/arus-mudik-di-pelabuhan-samarinda-penumpang-kapal-capai-1-750-orang | Dimas / MKN / Radar Media Network | pending |

Kandidat lain yang belum dipakai ada di `docs/ASSETS.md`.

## Catatan sebelum produksi

- Ganti foto `pending` dengan foto berizin tertulis atau kiriman klien, lalu perbarui status di tabel ini.
- Jangan memakai foto insiden kebakaran atau kecelakaan.
- Jangan memakai foto kapal perusahaan lain sebagai gambar utama.
