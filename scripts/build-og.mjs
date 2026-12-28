// Render public/og-image.jpg (1200x630) dengan dev server berjalan di :5173.
import { chromium } from 'playwright-core'
import { join } from 'node:path'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })

const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
@font-face{font-family:'PJS';src:url('${BASE}/node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2') format('woff2');font-weight:200 800;}
@font-face{font-family:'JBM';src:url('${BASE}/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2') format('woff2');font-weight:100 800;}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f3f0ea;font-family:'PJS',sans-serif;color:#0f172a;overflow:hidden;position:relative}
.panel{position:absolute;inset:0 auto 0 0;width:740px;padding:56px 0 48px 56px;display:flex;flex-direction:column;z-index:3}
.kicker{font-family:'JBM',monospace;font-size:15px;font-weight:500;color:#c50000}
h1{margin-top:30px;font-size:104px;line-height:.92;font-weight:700;letter-spacing:-.055em}
h1 span{display:block;color:#f40001}
.rule{width:96px;height:4px;background:#f40001;margin-top:30px}
.tag{margin-top:26px;font-size:23px;font-weight:500;line-height:1.45;color:#475569;max-width:520px}
.meta{margin-top:auto;padding-top:20px;border-top:1px solid rgba(7,16,31,.16);font-family:'JBM',monospace;font-size:14px;color:#475569;max-width:600px;display:flex;gap:14px;flex-wrap:wrap}
.meta b{color:#0f172a;font-weight:600}
.photo{position:absolute;right:0;top:0;width:480px;height:630px;z-index:1;background:#07101f}
.photo img{width:100%;height:100%;object-fit:cover;object-position:52% 50%}
.caption{position:absolute;right:20px;bottom:18px;z-index:2;font-family:'JBM',monospace;font-size:10px;color:#f3f0ea;background:rgba(7,16,31,.72);padding:6px 9px}
</style></head><body>
<div class="panel">
  <div class="kicker">Pelayaran Samarinda sejak 1994</div>
  <h1>Bunga<span>Teratai.</span></h1>
  <div class="rule"></div>
  <p class="tag">Charter tongkang, tugboat, dan angkutan kargo curah dari Samarinda.</p>
  <div class="meta"><span><b>39 kapal</b></span><span>18 tugboat</span><span>18 tongkang</span><span>Samarinda, Kaltim</span></div>
</div>
<div class="photo"><img src="${BASE}/images/hero.webp" alt=""></div>
<div class="caption">KM Prince Soya. Foto: Tribun Parepare.</div>
</body></html>`

await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
await page.screenshot({ path: join(process.cwd(), 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
await browser.close()
console.log('og-image.jpg written')
