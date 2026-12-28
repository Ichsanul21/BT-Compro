// Unduh foto kandidat berlisensi pending dan konversi ke WebP, plus ikon inisial.
import { mkdir, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const imgDir = join(root, 'public', 'images')
const tmpDir = join(root, '.asset-cache')
await mkdir(imgDir, { recursive: true })
await mkdir(tmpDir, { recursive: true })

const photos = [
  {
    name: 'hero',
    // KM Prince Soya di perairan Parepare, dibantu tugboat. Foto udara Jarak jauh.
    url: 'https://asset.tribunnews.com/DaNml9RzKgyfj6YGgnGNXLQH5Ao=/1200x675/filters:upscale():quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/makassar/foto/bank/originals/20261223-KM-Prince-Soya.jpg',
    width: 1600,
    quality: 80,
    credit: 'Tribun Parepare',
    sourceUrl:
      'https://makassar.tribunnews.com/parepare/1861812/angin-kencang-dan-gelombang-tinggi-di-parepare-km-prince-soya-tetap-berlayar-ke-samarinda',
  },
  {
    name: 'boarding',
    // Penumpang naik ke KM Prince Soya lewat tangga di Pelabuhan Samarinda.
    url: 'https://radarmedia.id/wp-content/uploads/2026/03/PHOTO-2026-03-16-00-26-46-scaled.jpg',
    width: 1400,
    quality: 78,
    credit: 'Dimas / MKN / Radar Media Network',
    sourceUrl:
      'https://radarmedia.id/arus-mudik-di-pelabuhan-samarinda-penumpang-kapal-capai-1-750-orang',
  },
]

const decoded = new Set()

for (const photo of photos) {
  try {
    const raw = join(tmpDir, `${photo.name}.source`)
    if (!existsSync(raw)) {
      const res = await fetch(photo.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BungaTerataiSite/1.0)', Accept: 'image/*' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 5000) throw new Error('respons terlalu kecil, bukan gambar')
      await writeFile(raw, buf)
    }
    const out = join(imgDir, `${photo.name}.webp`)
    const info = await sharp(raw)
      .rotate()
      .resize({ width: photo.width, withoutEnlargement: true })
      .modulate({ saturation: 1.06, brightness: 1.02 })
      .webp({ quality: photo.quality, effort: 5 })
      .toFile(out)
    decoded.add(photo.name)
    console.log(
      `${photo.name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB  (${photo.credit}, pending)`,
    )
  } catch (error) {
    console.error(`GAGAL ${photo.name}: ${error.message}`)
  }
}

try {
  await rm(tmpDir, { recursive: true, force: true })
} catch {
  console.warn('Cache sementara tidak terhapus, aman diabaikan.')
}

if (!decoded.has('hero')) {
  console.error('Hero gagal diunduh. Periksa koneksi atau URL.')
  process.exit(1)
}
console.log('Aset selesai. Ingat: semua foto internet berstatus pending sampai ada izin.')
