import { chromium } from 'playwright-core'
import { gzipSync } from 'node:zlib'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { templates } from '../src/data/whatsapp.ts'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE_ORIGIN = new URL(BASE).origin
const BASE_HOST = new URL(BASE).hostname

const ISSUES = []
const INFO = []
const issue = (message) => ISSUES.push(message)

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })

async function newPage(width, height, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < 640,
    hasTouch: width < 640,
    ...options,
  })
  const page = await context.newPage()
  const requests = []
  const websockets = []

  page.on('console', (msg) => {
    if (msg.type() === 'error') issue(`console error: ${msg.text()}`)
  })
  page.on('pageerror', (err) => issue(`page error: ${err.message}`))
  page.on('response', (res) => {
    if (res.status() >= 400) issue(`HTTP ${res.status()}: ${res.url()}`)
  })
  page.on('requestfailed', (req) => issue(`request failed: ${req.url()}`))
  page.on('request', (req) => requests.push({ url: req.url(), type: req.resourceType() }))
  page.on('websocket', (ws) => websockets.push(ws.url()))

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  return { context, page, requests, websockets }
}

async function loadLazyImages(page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= total; y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(80)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 15000 })
  await page.waitForTimeout(300)
}

async function assertNoOverflow(page, label) {
  const widths = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }))
  if (widths.scrollW > widths.clientW) issue(`Overflow horizontal pada ${label}: ${widths.scrollW} > ${widths.clientW}`)
  INFO.push(`Overflow ${label}: scrollW=${widths.scrollW}, clientW=${widths.clientW}`)
}

// ---------- Desktop ----------
{
  const { context, page, requests, websockets } = await newPage(1440, 900)
  await loadLazyImages(page)

  const s = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a[href^="#"]')]
    const brokenAnchors = anchors
      .map((a) => a.getAttribute('href'))
      .filter((href) => href && !document.querySelector(href))
    const deadLinks = [...document.querySelectorAll('a[href="#"]')].length
    const images = [...document.images]
    const brokenImages = images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
    const missingAlt = images.filter((img) => !img.hasAttribute('alt')).map((img) => img.src)
    const missingDims = images.filter((img) => !img.getAttribute('width') || !img.getAttribute('height')).map((img) => img.src)
    const h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.trim())
    const headingLevels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]))
    const external = [...document.querySelectorAll('a[href^="http"]')].map((a) => ({
      href: a.href,
      target: a.target,
      rel: a.rel,
    }))
    const unnamedLinks = [...document.querySelectorAll('a')].filter(
      (a) => !a.textContent.trim() && !a.getAttribute('aria-label'),
    ).length
    const sections = [...document.querySelectorAll('section[id]')].map((el) => el.id)
    const inputElements = document.querySelectorAll('form, input, textarea, select, [contenteditable]').length
    const waLinks = [...document.querySelectorAll('a[href^="https://wa.me/"]')].map((a) => a.href)
    const stats = Object.fromEntries(
      [...document.querySelectorAll('[data-stat]')].map((el) => [el.getAttribute('data-stat'), el.textContent.trim()]),
    )
    const vessels = document.querySelectorAll('[data-vessel]').length
    const pressed = [...document.querySelectorAll('[data-filter][aria-pressed="true"]')].map((b) =>
      b.getAttribute('data-filter'),
    )
    return {
      brokenAnchors,
      deadLinks,
      brokenImages,
      missingAlt,
      missingDims,
      h1,
      headingLevels,
      external,
      unnamedLinks,
      sections,
      inputElements,
      waLinks,
      stats,
      vessels,
      pressed,
      text: document.body.innerText,
      cookie: document.cookie,
      localStorage: localStorage.length,
      sessionStorage: sessionStorage.length,
      title: document.title,
    }
  })

  if (s.brokenAnchors.length) issue(`Anchor rusak: ${s.brokenAnchors.join(', ')}`)
  if (s.deadLinks) issue(`Ada ${s.deadLinks} tautan href="#".`)
  if (s.brokenImages.length) issue(`Gambar rusak: ${s.brokenImages.join(', ')}`)
  if (s.missingAlt.length) issue(`Gambar tanpa alt: ${s.missingAlt.join(', ')}`)
  if (s.missingDims.length) issue(`Gambar tanpa width/height: ${s.missingDims.join(', ')}`)
  if (s.h1.length !== 1) issue(`Harus satu h1, dapat ${s.h1.length}: ${s.h1.join(' | ')}`)
  if (s.unnamedLinks) issue(`${s.unnamedLinks} tautan tanpa nama aksesibel.`)
  if (!s.title || s.title.length < 20) issue(`Title terlalu pendek: ${s.title}`)

  for (let i = 1; i < s.headingLevels.length; i += 1) {
    if (s.headingLevels[i] - s.headingLevels[i - 1] > 1) {
      issue(`Urutan heading melompat dari h${s.headingLevels[i - 1]} ke h${s.headingLevels[i]} (indeks ${i})`)
      break
    }
  }

  for (const link of s.external) {
    if (link.target !== '_blank' || !link.rel.includes('noopener') || !link.rel.includes('noreferrer')) {
      issue(`Tautan eksternal tanpa target/rel lengkap: ${link.href}`)
    }
  }

  const requiredSections = ['beranda', 'layanan', 'armada', 'rute', 'tentang', 'kontak']
  for (const id of requiredSections) {
    if (!s.sections.includes(id)) issue(`Section #${id} tidak ditemukan.`)
  }

  // Input lockdown
  if (s.inputElements) issue(`Elemen input ditemukan: ${s.inputElements}`)
  if (s.cookie !== '') issue(`Cookie tidak kosong: ${s.cookie}`)
  if (s.localStorage !== 0) issue(`localStorage berisi ${s.localStorage} item.`)
  if (s.sessionStorage !== 0) issue(`sessionStorage berisi ${s.sessionStorage} item.`)

  const badRequests = requests.filter((req) => {
    const url = req.url
    if (!/^https?:/.test(url)) return false
    if (new URL(url).origin !== BASE_ORIGIN) return true
    if (['xhr', 'fetch', 'eventsource'].includes(req.type)) return true
    return !['document', 'script', 'stylesheet', 'font', 'image', 'other'].includes(req.type)
  })
  if (badRequests.length) {
    issue(`Request tidak diizinkan: ${badRequests.map((r) => `${r.type} ${r.url}`).join(', ')}`)
  }
  for (const ws of websockets) {
    if (new URL(ws).hostname !== BASE_HOST) issue(`WebSocket eksternal: ${ws}`)
  }

  // Forbidden text (case-insensitive for words, exact case for acronyms)
  const lowerText = s.text.toLowerCase()
  for (const word of ['\u2014', 'badranaya', 'kaltaqa', 'testimoni', '254', 'jasa tunda', '2002', '2004', '1970', '1982']) {
    if (lowerText.includes(word)) issue(`Teks terlarang muncul di halaman: ${word}`)
  }
  if (/\b(ISM|ISO)\b/.test(s.text)) issue('Teks terlarang muncul di halaman: ISM atau ISO')

  // Tap targets on desktop
  const smallDesktopTargets = await page.evaluate(() =>
    [...document.querySelectorAll('a[href], button, summary')]
      .filter((el) => {
        if (el.closest('[hidden]')) return false
        if (el.classList.contains('sr-only')) return false
        const r = el.getBoundingClientRect()
        const style = getComputedStyle(el)
        return r.width > 0 && r.height > 0 && style.visibility !== 'hidden' && r.height < 40
      })
      .map((el) => `${el.tagName} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}" h=${Math.round(el.getBoundingClientRect().height)}`),
  )
  if (smallDesktopTargets.length) issue(`Target sentuh desktop di bawah 40px: ${smallDesktopTargets.join(' | ')}`)

  // Stats
  const expectedStats = { total: '39', tugboats: '18', barges: '18', passenger: '2', spob: '1', since: '1994' }
  for (const [key, value] of Object.entries(expectedStats)) {
    if (s.stats[key] !== value) issue(`Statistik ${key} harus ${value}, dapat ${s.stats[key]}`)
  }

  // WhatsApp links
  if (s.waLinks.length < 7) issue(`Tautan wa.me hanya ${s.waLinks.length}, minimal 7.`)
  const usedTemplates = new Set()
  for (const href of s.waLinks) {
    const match = href.match(/^https:\/\/wa\.me\/(\d{8,15})\?text=(.+)$/)
    if (!match) {
      issue(`Format tautan WhatsApp salah: ${href}`)
      continue
    }
    if (match[1] !== '6281258070694') issue(`Nomor WhatsApp salah: ${match[1]}`)
    const decoded = decodeURIComponent(match[2])
    if (!Object.values(templates).includes(decoded)) issue(`Pesan WhatsApp tidak berasal dari template: ${decoded}`)
    if (href !== `https://wa.me/6281258070694?text=${encodeURIComponent(decoded)}`) {
      issue(`Pesan WhatsApp tidak ter-encode benar: ${href}`)
    }
    usedTemplates.add(decoded)
  }
  if (usedTemplates.size !== 6) issue(`Template terpakai ${usedTemplates.size}, harus 6.`)

  const headerCta = await page.locator('header a[href^="https://wa.me/"]').first().getAttribute('href')
  if (!headerCta) issue('CTA WhatsApp di header tidak ditemukan.')
  else if (decodeURIComponent(headerCta.split('text=')[1]) !== templates.default) {
    issue('CTA header tidak memakai template default.')
  }

  // Fleet filters
  if (s.vessels !== 39) issue(`Awalnya harus 39 kapal, dapat ${s.vessels}`)
  if (s.pressed.join(',') !== 'all') issue(`Filter aktif awal salah: ${s.pressed.join(',')}`)

  // Daftar armada: 5 baris terlihat, sisanya digulir di dalam panel
  const scrollInfo = await page.evaluate(() => {
    const scroller = document.querySelector('.fleet-scroll')
    const rows = [...document.querySelectorAll('[data-vessel]')]
    const rect = scroller.getBoundingClientRect()
    const visibleRows = rows.filter((el) => {
      const r = el.getBoundingClientRect()
      return r.top >= rect.top - 1 && r.bottom <= rect.bottom + 1
    }).length
    const before = scroller.scrollTop
    scroller.scrollTop = scroller.scrollHeight
    const after = scroller.scrollTop
    scroller.scrollTop = 0
    return {
      clientHeight: scroller.clientHeight,
      scrollHeight: scroller.scrollHeight,
      visibleRows,
      tabIndex: scroller.getAttribute('tabindex'),
      overflowY: getComputedStyle(scroller).overflowY,
      scrolled: after > before,
    }
  })
  if (Math.abs(scrollInfo.clientHeight - 365) > 1) issue(`Tinggi wadah armada harus 365px (5 baris), dapat ${scrollInfo.clientHeight}`)
  if (scrollInfo.visibleRows !== 5) issue(`Harus 5 baris kapal terlihat, dapat ${scrollInfo.visibleRows}`)
  if (scrollInfo.scrollHeight <= scrollInfo.clientHeight) issue('Daftar armada harus bisa digulir di dalam panel')
  if (scrollInfo.overflowY !== 'auto' && scrollInfo.overflowY !== 'scroll') issue(`Overflow daftar armada salah: ${scrollInfo.overflowY}`)
  if (scrollInfo.tabIndex !== '0') issue('Wadah daftar armada tidak bisa difokus dengan keyboard')
  if (!scrollInfo.scrolled) issue('Daftar armada tidak merespons gulir')
  INFO.push(
    `Fleet scroll: clientH=${scrollInfo.clientHeight}, scrollH=${scrollInfo.scrollHeight}, visibleRows=${scrollInfo.visibleRows}`,
  )

  const filterChecks = [
    ['tugboat', 18],
    ['barge', 18],
    ['passenger', 2],
    ['spob', 1],
    ['all', 39],
  ]
  for (const [key, expected] of filterChecks) {
    await page.locator(`[data-filter="${key}"]`).click()
    await page.waitForTimeout(100)
    const count = await page.locator('[data-vessel]').count()
    const active = await page.locator('[data-filter][aria-pressed="true"]').evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-filter')),
    )
    if (count !== expected) issue(`Filter ${key}: harus ${expected} kapal, dapat ${count}`)
    if (active.length !== 1 || active[0] !== key) issue(`Filter ${key}: aria-pressed salah (${active.join(',')})`)
    const label = await page.locator('[data-fleet-count]').innerText()
    if (!label.includes(String(expected))) issue(`Label jumlah filter ${key} salah: ${label}`)
  }

  // Keyboard filter
  await page.locator('[data-filter="spob"]').focus()
  await page.keyboard.press('Enter')
  if ((await page.locator('[data-vessel]').count()) !== 1) issue('Filter SPOB tidak jalan dengan Enter.')
  await page.locator('[data-filter="all"]').focus()
  await page.keyboard.press('Space')
  if ((await page.locator('[data-vessel]').count()) !== 39) issue('Filter Semua tidak jalan dengan Space.')

  // Details vessel
  const firstRow = page.locator('[data-vessel]').first()
  await firstRow.locator('summary').click()
  const openState = await firstRow.evaluate((el) => ({ open: el.open, text: el.textContent }))
  if (!openState.open || !/Mesin/.test(openState.text)) issue('Detail kapal tidak terbuka atau spesifikasi hilang.')
  await firstRow.locator('summary').click()

  // Anchor scroll under sticky header
  await page.locator('header nav[aria-label="Navigasi utama"] a[href="#layanan"]').click()
  await page.waitForFunction(
    () => {
      const target = document.querySelector('#layanan')
      const top = target.getBoundingClientRect().top
      return location.hash === '#layanan' && top > 80 && top < 130
    },
    null,
    { timeout: 5000 },
  )
  await page.waitForTimeout(200)
  const anchorState = await page.evaluate(() => ({
    hash: location.hash,
    targetTop: Math.round(document.querySelector('#layanan').getBoundingClientRect().top),
    headerBottom: Math.round(document.querySelector('header').getBoundingClientRect().bottom),
  }))
  if (anchorState.targetTop < anchorState.headerBottom) issue(`Anchor tertutup header: ${JSON.stringify(anchorState)}`)
  INFO.push(`Anchor #layanan -> top=${anchorState.targetTop}, header bottom=${anchorState.headerBottom}`)

  // Skip link
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  const skip = await page.evaluate(() => {
    const el = document.activeElement
    const r = el.getBoundingClientRect()
    return { href: el.getAttribute('href'), width: Math.round(r.width), height: Math.round(r.height) }
  })
  if (skip.href !== '#main-content' || skip.width < 20 || skip.height < 20) {
    issue(`Skip link tidak fokus pada Tab pertama: ${JSON.stringify(skip)}`)
  }
  await page.keyboard.press('Enter')
  await page.waitForTimeout(250)
  const afterSkip = await page.evaluate(() => ({ hash: location.hash, activeId: document.activeElement?.id }))
  if (afterSkip.hash !== '#main-content') issue(`Skip link tidak mengubah hash: ${JSON.stringify(afterSkip)}`)
  if (afterSkip.activeId !== 'main-content') issue(`Fokus tidak pindah ke main: ${JSON.stringify(afterSkip)}`)
  INFO.push(`Skip link: ${JSON.stringify(skip)} -> ${JSON.stringify(afterSkip)}`)

  INFO.push(`Desktop: h1="${s.h1[0]}", ${s.waLinks.length} tautan WA, ${s.vessels} kapal awal, ${s.external.length} tautan eksternal`)
  await assertNoOverflow(page, '1440px')
  await context.close()
}

// ---------- Mobile 390 ----------
{
  const { context, page } = await newPage(390, 844)
  await loadLazyImages(page)
  await assertNoOverflow(page, '390px')

  const toggle = page.locator('button[aria-controls="mobile-menu"]')
  if (!(await toggle.isVisible())) issue('Tombol menu mobile tidak terlihat.')

  await toggle.click()
  await page.waitForTimeout(200)
  if ((await toggle.getAttribute('aria-expanded')) !== 'true') issue('Menu mobile tidak set aria-expanded true.')
  const menuVisible = await page.locator('#mobile-menu').evaluate((el) => {
    const r = el.getBoundingClientRect()
    return !el.hidden && r.height > 100
  })
  if (!menuVisible) issue('Panel menu mobile tidak terbuka.')

  await page.keyboard.press('Escape')
  await page.waitForTimeout(200)
  const afterEscape = await page.evaluate(() => ({
    expanded: document.querySelector('button[aria-controls="mobile-menu"]').getAttribute('aria-expanded'),
    hidden: document.querySelector('#mobile-menu').hidden,
    focusIsToggle: document.activeElement === document.querySelector('button[aria-controls="mobile-menu"]'),
  }))
  if (afterEscape.expanded !== 'false' || !afterEscape.hidden) issue(`Escape tidak menutup menu: ${JSON.stringify(afterEscape)}`)
  if (!afterEscape.focusIsToggle) issue('Fokus tidak kembali ke tombol menu setelah Escape.')

  await toggle.click()
  await page.waitForTimeout(200)
  await page.locator('#mobile-menu a[href="#layanan"]').click()
  await page.waitForFunction(
    () => {
      const target = document.querySelector('#layanan')
      const top = target.getBoundingClientRect().top
      return location.hash === '#layanan' && top > 80 && top < 130
    },
    null,
    { timeout: 5000 },
  )
  await page.waitForTimeout(200)
  const mobileAnchor = await page.evaluate(() => ({
    expanded: document.querySelector('button[aria-controls="mobile-menu"]').getAttribute('aria-expanded'),
    hidden: document.querySelector('#mobile-menu').hidden,
    targetTop: Math.round(document.querySelector('#layanan').getBoundingClientRect().top),
    headerBottom: Math.round(document.querySelector('header').getBoundingClientRect().bottom),
  }))
  if (mobileAnchor.expanded !== 'false' || !mobileAnchor.hidden) issue('Menu mobile tidak menutup setelah tautan dipilih.')
  if (mobileAnchor.targetTop < mobileAnchor.headerBottom) issue(`Anchor mobile tertutup header: ${JSON.stringify(mobileAnchor)}`)

  const smallTargets = await page.evaluate(() =>
    [...document.querySelectorAll('a[href], button, summary')]
      .filter((el) => {
        if (el.closest('[hidden]')) return false
        if (el.classList.contains('sr-only')) return false
        const r = el.getBoundingClientRect()
        const style = getComputedStyle(el)
        return r.width > 0 && r.height > 0 && style.visibility !== 'hidden' && r.height < 40
      })
      .map((el) => `${el.tagName} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}" h=${Math.round(el.getBoundingClientRect().height)}`),
  )
  if (smallTargets.length) issue(`Target sentuh di bawah 40px: ${smallTargets.join(' | ')}`)
  INFO.push(`Mobile 390: menu, escape, anchor, target sentuh OK.`)
  await context.close()
}

// ---------- Mobile 320 overflow ----------
{
  const { context, page } = await newPage(320, 720)
  await loadLazyImages(page)
  await assertNoOverflow(page, '320px')
  await context.close()
}

// ---------- Reduced motion ----------
{
  const { context, page } = await newPage(1440, 900, { reducedMotion: 'reduce' })
  const motion = await page.evaluate(() => ({
    revealOpacity: getComputedStyle(document.querySelector('.reveal')).opacity,
    revealVisibleClass: document.querySelector('.reveal').classList.contains('is-visible'),
    marqueeAnimation: getComputedStyle(document.querySelector('.marquee-track')).animationName,
    heroAnimation: getComputedStyle(document.querySelector('.hero-media img')).animationName,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  }))
  if (motion.revealOpacity !== '1') issue(`Reduced motion: reveal opacity ${motion.revealOpacity}`)
  if (motion.marqueeAnimation !== 'none') issue(`Reduced motion: marquee animation ${motion.marqueeAnimation}`)
  if (motion.heroAnimation !== 'none') issue(`Reduced motion: hero animation ${motion.heroAnimation}`)
  if (motion.scrollBehavior !== 'auto') issue(`Reduced motion: scroll-behavior ${motion.scrollBehavior}`)
  INFO.push(`Reduced motion: reveal=${motion.revealOpacity}, marquee=${motion.marqueeAnimation}, hero=${motion.heroAnimation}`)
  await context.close()
}

await browser.close()

// ---------- Assets & budgets ----------
const credits = existsSync('CREDITS.md') ? readFileSync('CREDITS.md', 'utf8') : ''
const imgDir = join(process.cwd(), 'public', 'images')
const imageFiles = existsSync(imgDir) ? readdirSync(imgDir) : []
for (const file of imageFiles) {
  if (!credits.includes(file)) issue(`Gambar ${file} belum tercatat di CREDITS.md`)
}
const heroPath = join(imgDir, 'hero.webp')
if (!existsSync(heroPath)) issue('public/images/hero.webp tidak ada.')
else {
  const heroSize = statSync(heroPath).size
  INFO.push(`hero.webp: ${(heroSize / 1024).toFixed(0)} KB`)
  if (heroSize > 256000) issue(`hero.webp terlalu besar: ${heroSize} byte`)
}

if (existsSync('dist/assets')) {
  const files = readdirSync('dist/assets')
  const total = (ext) =>
    files
      .filter((file) => file.endsWith(ext))
      .reduce((sum, file) => sum + gzipSync(readFileSync(join('dist', 'assets', file))).length, 0)
  const js = total('.js')
  const css = total('.css')
  const fontRaw = files
    .filter((file) => file.endsWith('.woff2'))
    .reduce((sum, file) => sum + statSync(join('dist', 'assets', file)).size, 0)
  INFO.push(
    `Dist gzip: JS ${(js / 1024).toFixed(1)} KB, CSS ${(css / 1024).toFixed(1)} KB, font ${(fontRaw / 1024).toFixed(1)} KB`,
  )
  if (js > 92160) issue(`JS gzip ${(js / 1024).toFixed(1)} KB melebihi 90 KB`)
  if (css > 30720) issue(`CSS gzip ${(css / 1024).toFixed(1)} KB melebihi 30 KB`)
  if (fontRaw > 204800) issue(`Font ${(fontRaw / 1024).toFixed(1)} KB melebihi 200 KB`)
} else {
  INFO.push('dist/ belum ada, pemeriksaan ukuran build dilewati. Jalankan npm run build dulu.')
}

console.log(INFO.join('\n'))
if (ISSUES.length) {
  console.log(`\nISSUES (${ISSUES.length}):`)
  for (const item of ISSUES) console.log(`- ${item}`)
  process.exit(1)
}
console.log('\nQA PASSED: no issues found.')
