# Konten PT Bunga Teratai

Sumber kebenaran untuk copy dan data situs. Hanya butir berstatus `TERVERIFIKASI` yang boleh tayang. Butir `PERLU KONFIRMASI` hanya boleh tayang setelah dicatat terverifikasi di file ini.

Status data per 2026-12-28.

## Identitas perusahaan

| Butir | Nilai | Status | Sumber |
|---|---|---|---|
| Nama resmi | PT Bunga Teratai | TERVERIFIKASI | Registry Kemenkumham (companieshouse.id), pemberitaan |
| Lokasi | Samarinda, Kalimantan Timur | TERVERIFIKASI | Registry, pemberitaan |
| Berdiri | 1994 | TERVERIFIKASI | Company Profile BT, presentasi profil perusahaan, pemberitaan |
| Status usaha | Penanaman Modal Dalam Negeri (PMDN) | TERVERIFIKASI | Company Profile BT |
| Asosiasi | Anggota INSA | TERVERIFIKASI | Company Profile BT |
| Manajemen keselamatan | Document of Compliance (DOC) dan Safety Management Certificate (SMC) dari Biro Klasifikasi Indonesia | TERVERIFIKASI | Company Profile BT |
| Legalitas | NIB 8120210011463, SIUPAL BXXV-242/AL.58, NPWP 01.614.919.7-722.000 | TERVERIFIKASI | Company Profile BT |
| KBLI | 52221 Pelayanan Kepelabuhanan Laut; 50111 Angkutan Laut Dalam Negeri Liner dan Tramper untuk Penumpang; 50132 Angkutan Laut Perairan Pelabuhan Dalam Negeri untuk Barang | TERVERIFIKASI | Company Profile BT |
| Afiliasi | PT Syukur Bersaudara, PT Dwi Karya Kaltim, PT Tata Armada Bersama, PT Saha Agropalm Mandiri | TERVERIFIKASI | Company Profile BT |
| Direktur Utama | Tidak ditampilkan di web | TERVERIFIKASI | Media Kaltim, Radar Media, Tribun (2026); instruksi pemilik proyek 2026-12-28 |
| Jumlah karyawan | 254 | PERLU KONFIRMASI | Presentasi internal bank 2025 |
| Domain lama | bungaterataigroup.com | TERVERIFIKASI | Dibuat 2016, DNS tidak resolve pada 2026-12-27 |

Catatan nama: banyak entitas lain bernama Bunga Teratai (operator feri Maluku di Easybook, CV konveksi Jakarta, PT Bunga Teratai Cemerlang di Bogor, kapal kontainer MISC). Situs selalu menulis "PT Bunga Teratai, Samarinda".

## Alamat dan kontak

Alamat resmi (tayang):

```
PT Bunga Teratai
Jl. Mulawarman No. 23, Kel. Pelabuhan, Kec. Samarinda Kota
Samarinda, Kalimantan Timur 75112
Indonesia
```

Status: TERVERIFIKASI dari Company Profile BT (2026-12-28, instruksi pemilik proyek menyesuaikan dengan company profile). Koordinat dari situs grup `syukurbersaudara.id` (-0.5028313, 117.1524454).

Kantor cabang: Jl. Dg. Parani No. 27, Kota Parepare, Sulawesi Selatan.

| Kanal | Nilai | Status | Sumber |
|---|---|---|---|
| Telepon kantor pusat | (0541) 731034 | TERVERIFIKASI | Company Profile BT |
| Telepon kantor cabang | (0421) 23238 | TERVERIFIKASI | Company Profile BT |
| WhatsApp | +62 812-5807-0694 (`6281258070694`) | TERVERIFIKASI | Pemilik proyek, 2026-12-27. Kanal kontak utama. |
| Email | adm.teratai@gmail.com dan adm2.teratai@gmail.com | TERVERIFIKASI | Company Profile BT |
| Instagram | belum ada akun resmi terverifikasi | KOSONG | Hanya halaman lokasi |
| Situs lama | bungaterataigroup.com | MATI | DNS tidak resolve |

Catatan alamat: Google Maps dan halaman lokasi Instagram menampilkan `Jl. Nahkoda No. 35, Karang Mumus, Samarinda 75256`. Jangan tayang sebagai alamat utama. Bisa jadi kantor operasional atau data lama.

## Template WhatsApp

Nomor: `6281258070694`. Semua pesan dibuka lewat `https://wa.me/6281258070694?text=<encodeURIComponent(pesan)>`. Pengunjung boleh mengubah teks di WhatsApp sebelum mengirim. Tidak ada data yang dikirim dari situs.

| Key | Label tombol | Pesan |
|---|---|---|
| `default` | Hubungi via WhatsApp | Halo PT Bunga Teratai, saya ingin berdiskusi mengenai kebutuhan charter kapal. Apakah bisa dibantu? |
| `charter-barge` | Charter tongkang | Halo PT Bunga Teratai, saya ingin menanyakan ketersediaan tongkang untuk pengiriman kami. |
| `charter-tug` | Charter tugboat | Halo PT Bunga Teratai, saya ingin menanyakan ketersediaan tugboat untuk kebutuhan operasional kami. |
| `bulk` | Angkutan batu bara dan kargo curah | Halo PT Bunga Teratai, saya ingin berdiskusi mengenai pengangkutan batu bara atau kargo curah. |
| `passenger` | Kapal penumpang | Halo PT Bunga Teratai, saya ingin menanyakan informasi kapal penumpang rute Samarinda ke Parepare. |
| `shipyard` | Galangan kapal | Halo PT Bunga Teratai, saya ingin menanyakan layanan galangan dan perbaikan kapal. |

Ubah template di `src/data/whatsapp.ts`, lalu jalankan `npm run build`. Tanpa em dash.

## Armada

Sumber: `list kapal.pdf` (39 kapal). Angka turunan dihitung dari `src/data/fleet.ts`, jangan ditulis manual di komponen.

Ringkasan terverifikasi (mengikuti Company Profile BT, 2026-12-28):

- 39 kapal: 18 tugboat, 18 tongkang, 1 kapal penumpang, 1 kapal kargo, 1 kapal tanki.
- Tugboat: GT 187 sampai 285, dibuat 1997 sampai 2025 di Samarinda, daya 2 x 829 HP sampai 2 x 1100 HP.
- Tongkang: GT 3.099 sampai 3.379, dibuat 2007 sampai 2025 di Batam.
- Kapal penumpang: KM Prince Soya (3.655 GT, 1994, Jepang, 2 x 3000 PS).
- Kapal kargo: KM Tata Armada 01 (1.462 GT, 1995, Batam).
- Kapal tanki: KMT Bunga Teratai (66 GT, 2001, Samarinda, 1 x 170 PS).
- Rentang tahun seluruh armada: 1994 sampai 2025.

Tampilan situs: hanya ringkasan jenis dan jumlah kapal (tugboat 18, tongkang 18, kapal penumpang 1, kapal kargo 1, kapal tanki 1). Nama dan spesifikasi per kapal tidak ditampilkan di situs, cukup di data internal `src/data/fleet.ts`. Foto kapal boleh tampil dengan caption yang menyebut kapal secara umum ("kapal penumpang PT Bunga Teratai"), tanpa nama unit.

Rentang tahun per jenis yang boleh disebut di narasi ringkasan: tugboat dibangun di Samarinda 1997 dan 2025; tongkang dibuat di Batam 2007 dan 2025.

## Konteks operasi (Sungai Mahakam)

Fakta publik untuk section narasi operasi:

- Sungai Mahakam adalah jalur utama pengangkutan batu bara dari pedalaman Kalimantan Timur menuju pelabuhan. Sumber: Bisnis.com Kalimantan, 18 September 2025; Kaltim Kece, 25 September 2025.
- Sekitar 200 pergerakan kapal per hari di Sungai Mahakam. Sumber: Kaltim Kece, 25 September 2025 (data Pelindo).
- Arus, pasang surut, dan pendangkalan di muara ikut menentukan waktu keberangkatan. Sumber: Media Kaltim, 15 Maret 2026 (pernyataan Direktur Utama PT Bunga Teratai).
- Waktu keberangkatan dapat disesuaikan dengan kondisi air. Sumber: Media Kaltim, 15 Maret 2026.

Sitasi sumber ditampilkan kecil di bawah angka pada section tersebut.

Catatan klasifikasi: kategori armada mengikuti Company Profile BT (2026-12-28): KM Tata Armada 01 sebagai kapal kargo dan KMT Bunga Teratai sebagai kapal tanki minyak.

Data belum ada: dimensi dan kapasitas muatan tongkang (MT), mesin dan daya KM Tata Armada 01, mesin TB Syukur 82, kelas dan bendera. Catatan galangan KTU menyebut beberapa tongkang berukuran 300 x 80 x 18 ft, tetapi belum mencakup semua unit dan belum diverifikasi klien. Jangan tayang.

### Tabel tugboat

| No | Nama | GT | Tahun | Dibuat | Mesin | Daya |
|---|---|---|---|---|---|---|
| 1 | TB Syukur 01 | 198 | 1997 | Samarinda | Yanmar 12 LAAK-UTE | 2 x 1030 HP |
| 2 | TB Syukur 03 | 250 | 2012 | Samarinda | Yanmar 6EY17W | 2 x 1100 HP |
| 3 | TB Syukur 11 | 246 | 2012 | Samarinda | Yanmar 6EY17W | 2 x 1100 HP |
| 4 | TB Syukur 23 | 196 | 2008 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 5 | TB Syukur 30 | 187 | 2009 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 6 | TB Syukur 32 | 263 | 2009 | Samarinda | Yanmar 6RY17 | 2 x 1000 HP |
| 7 | TB Syukur 36 | 278 | 2010 | Samarinda | Yanmar 6RY17 | 2 x 1000 HP |
| 8 | TB Syukur 45 | 260 | 2018 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 9 | TB Syukur 51 | 260 | 2020 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 10 | TB Syukur 52 | 264 | 2019 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 11 | TB Syukur 54 | 261 | 2018 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 12 | TB Syukur 56 | 262 | 2019 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 13 | TB Syukur 58 | 260 | 2020 | Samarinda | Yanmar 6 AYM-ETE | 2 x 829 HP |
| 14 | TB Syukur 62 | 285 | 2021 | Samarinda | Yanmar 6 AYEM-GT | 2 x 1008 HP |
| 15 | TB Syukur 70 | 232 | 2023 | Samarinda | Yanmar 6 AYMWET | 2 x 829 HP |
| 16 | TB Syukur 75 | 274 | 2023 | Samarinda | Yanmar 6EY17W | 2 x 1100 HP |
| 17 | TB Syukur 78 | 274 | 2023 | Samarinda | Mitsubishi S6R2-T2 MTKL3L-L | 2 x 1018 HP |
| 18 | TB Syukur 82 | 231 | 2025 | Samarinda | belum ada | 2 x 829 HP |

### Tabel tongkang

| No | Nama | GT | Tahun | Dibuat |
|---|---|---|---|---|
| 1 | BG Syukur 03 | 3100 | 2007 | Batam |
| 2 | BG Syukur 06 | 3103 | 2012 | Batam |
| 3 | BG Syukur 07 | 3107 | 2012 | Batam |
| 4 | BG Syukur 09 | 3103 | 2013 | Batam |
| 5 | BG Syukur 29 | 3107 | 2010 | Batam |
| 6 | BG Syukur 37 | 3107 | 2010 | Batam |
| 7 | BG Syukur 47 | 3173 | 2019 | Batam |
| 8 | BG Syukur 49 | 3379 | 2018 | Batam |
| 9 | BG Syukur 53 | 3117 | 2019 | Batam |
| 10 | BG Syukur 55 | 3173 | 2019 | Batam |
| 11 | BG Syukur 57 | 3173 | 2020 | Batam |
| 12 | BG Syukur 59 | 3117 | 2021 | Batam |
| 13 | BG Syukur 61 | 3117 | 2022 | Batam |
| 14 | BG Syukur 115 | 3103 | 2013 | Batam |
| 15 | BG Syukur 71 | 3099 | 2023 | Batam |
| 16 | BG Syukur 73 | 3099 | 2025 | Batam |
| 17 | BG Syukur 80 | 3178 | 2023 | Batam |
| 18 | BG Syukur 81 | 3204 | 2024 | Batam |

### Tabel kapal penumpang, kargo, dan tanki

| No | Nama | Jenis | GT | Tahun | Dibuat | Mesin | Daya |
|---|---|---|---|---|---|---|---|
| 1 | KM Prince Soya | Kapal penumpang | 3655 | 1994 | Jepang | Daihatsu 8 DLM-32 | 2 x 3000 PS |
| 2 | KM Tata Armada 01 | Kapal kargo | 1462 | 1995 | Batam | belum ada | belum ada |
| 3 | KMT Bunga Teratai | Kapal tanki | 66 | 2001 | Samarinda | Mitsubishi | 1 x 170 PS |

Info tambahan KM Prince Soya dari pemberitaan: Ro-Ro, panjang sekitar 97 m, lebar 14 m, kapasitas tercatat lebih dari 1.000 penumpang dan pernah mengangkut 1.692 sampai 1.750 orang saat arus mudik. Rute Samarinda sampai Parepare. Boleh dipakai sebagai deskripsi halaman armada. Sumber: Media Kaltim, Radar Media, Tribun Parepare.

## Layanan

| Layanan | Status | Catatan |
|---|---|---|
| Charter tongkang dan tugboat | TERVERIFIKASI | Inti bisnis, didukung 18 set armada |
| Angkutan batu bara dan kargo curah | TERVERIFIKASI | Umum di Mahakam dan port call AIS mencakup Muara Berau, Bontang, Banjarmasin |
| Jasa tunda | PERLU KONFIRMASI | Tugboat dipakai untuk menarik tongkang sendiri, belum jelas jasa tunda pihak ketiga |
| Angkutan penumpang Samarinda sampai Parepare | TERVERIFIKASI | KM Prince Soya, pemberitaan 2026 |
| Angkutan kargo Samarinda sampai Parepare | TERVERIFIKASI | Company Profile BT |
| Keagenan kapal di Samarinda | TERVERIFIKASI | Company Profile BT |
| Dukungan operasional pelabuhan | TERVERIFIKASI | Company Profile BT |
| Galangan kapal dan reparasi | TERVERIFIKASI | PT Syukur Bersaudara, grup usaha |

Wilayah operasi dari data AIS MagicPort (pelabuhan yang pernah disinggahi): Samarinda, Muara Berau, Banjarmasin, Bontang, Kendari, Majene, Parepare, Senipah, Semarang. Dipakai untuk peta rute secara umum, bukan janji rute layanan.

## Klien

Boleh tampil (instruksi pemilik proyek 2026-12-27). Nama dari presentasi internal 2025. Perlu satu konfirmasi akhir agar nama yang sudah tidak aktif tidak tayang.

| Klien | Dasar |
|---|---|
| PT Ancara Logistics Indonesia | Disebut eksplisit sebagai pelanggan tambahan armada 2021, juga emiten publik |
| PT Dekonaba Laju Bersama | Kontrak FC 2023 |
| PT Bumi Laut Shipping Service | Kontrak FC 2023 |
| PT Maritim Sanjaya Berkah | Kontrak TC TB Syukur 03 dan BG Syukur 81, 2025 |
| PT Krakatau Samudera Solusi | Invoice sewa kapal 2025 |

Jangan masuk daftar klien: PT Badranaya Trans Apsara dan PT Kaltaqa Carbon Asia. Keduanya hanya disebut sebagai potensi produk bank, bukan pelanggan Bunga Teratai.

Tampilkan sebagai nama teks. Tanpa logo sampai ada file resmi. Tanpa testimoni dan tanpa kutipan.

## Riwayat perusahaan

Hanya entri berstatus TERVERIFIKASI yang boleh dirender di halaman Tentang.

| Periode | Isi | Status |
|---|---|---|
| 1994 | PT Bunga Teratai didirikan untuk jasa transportasi laut penumpang dan barang | TERVERIFIKASI |
| 1970-an | Sarapping Beddu merintis usaha penangkapan ikan dengan kapal pukat | PERLU KONFIRMASI |
| 1982 | Larangan pukat, beralih ke pelayaran rakyat dan sembako lewat PT PRSSP | PERLU KONFIRMASI |
| 2002 atau 2004 | PT Syukur Bersaudara didirikan | KONFLIK: LinkedIn dan situs Syukur menyebut 2002, presentasi bank menyebut 2004 |
| 2010 | PT PRSSP tidak aktif, fokus ke PT Bunga Teratai | PERLU KONFIRMASI |
| 2020 | Kepemimpinan diteruskan ke anak-anak Sarapping Beddu | PERLU KONFIRMASI |
| 2021 | Tambah 3 set kapal, pelanggan PT Ancara Logistics Indonesia | PERLU KONFIRMASI |
| 2022 | Tambah 2 set tongkang dan tugboat untuk area Sulawesi | PERLU KONFIRMASI |
| 2023 | Bangun 1 tongkang dan 3 tugboat, kontrak FC Dekonaba dan Bumi Laut | PERLU KONFIRMASI |
| 2024 | Total 38 kapal | PERLU KONFIRMASI, sekarang 39 menurut PDF 2026 |

## Copy rules

- Bahasa Indonesia saja. Nada korporat dan manusiawi: informatif, tenang, spesifik, seperti staf perusahaan menjelaskan layanan. Bukan slogan, bukan iklan, tanpa hard-selling, tanpa metafora.
- Tanpa em dash. Tanpa kata buzzword. Tanpa klaim "terbaik", "terpercaya nomor 1", "aman tanpa risiko".
- Tanpa angka tanpa sumber.
- Tanpa data keuangan dari presentasi bank (omzet, pinjaman, agunan, neraca).
- Tanpa nama pengurus selain Direktur Utama sampai dikonfirmasi.
- CTA: "Hubungi kami", "Hubungi via WhatsApp", "Sampaikan kebutuhan Anda", "Kenali perusahaan".
- Gaya copy: jelaskan dulu situasi dan peran perusahaan, baru layanan. Tiap section tersambung: asal-usul, armada, cara merawat, layanan, cara kerja, konteks sungai, klien, kontak. Hindari kalimat jualan dan metafora.
- Kontak hanya lewat tautan WhatsApp dengan template tetap. Tidak ada form, input, atau data ketikan pengunjung.

## Tidak boleh dipublikasikan

- Data keuangan dan kredit BRI dari presentasi SlideShare.
- Nama Badranaya dan Kaltaqa sebagai klien.
- Foto dan berita insiden kebakaran KM Prince Soya (Agustus 2026) serta insiden penumpang jatuh.
- Alamat Jl. Nahkoda No. 35 sebagai alamat utama.
- Klaim sertifikasi, jumlah karyawan, dan detail dimensi sebelum diverifikasi.

## Sumber

- `list kapal.pdf` (dokumen lokal, 39 kapal)
- https://companieshouse.id/bunga-teratai-domicile-kota-samarinda
- https://syukurbersaudara.id/
- https://magicport.ai/owners-managers/indonesia/bunga-teratai-pt
- https://www.slideshare.net/slideshow/pt-bunga-teratai-unlimited-share-screen-test/282169091
- https://mediakaltim.com/arus-mudik-jalur-laut-samarinda-ramai-kapal-prince-soya-angkut-1-750-penumpang
- https://mediakaltim.com/kapal-penumpang-km-prince-soya-terbakar-di-samarinda-ksop-siapkan-kapal-pengganti
- https://radarmedia.id/arus-mudik-di-pelabuhan-samarinda-penumpang-kapal-capai-1-750-orang
- https://makassar.tribunnews.com/parepare/1861812/angin-kencang-dan-gelombang-tinggi-di-parepare-km-prince-soya-tetap-berlayar-ke-samarinda
- https://www.instagram.com/explore/locations/513894968662736/pt-bunga-teratai
- https://www.google.com/maps/place?q=place_id:ChIJnaEWs55_9i0R3IMixe9bRpw
- https://velocitydeveloper.com/website-www-bungaterataigroup-com-sudah-jadi
- https://www.ktushipyard.com/assets/uploads/media-uploader/ktu-performance-record-20261770611186.pdf
