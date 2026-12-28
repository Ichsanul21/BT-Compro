// Render public/og-image.jpg (1200x630) dengan dev server berjalan.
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
body{width:1200px;height:630px;background:#F8F8FF;font-family:'PJS',sans-serif;color:#141414;overflow:hidden;position:relative}
.panel{position:absolute;inset:0 auto 0 0;width:740px;padding:52px 0 46px 56px;display:flex;flex-direction:column;z-index:3}
.logo{height:62px;width:auto;align-self:flex-start}
.kicker{font-family:'JBM',monospace;font-size:13px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:#9a0002;margin-top:34px}
h1{margin-top:14px;font-size:70px;line-height:.98;font-weight:600;letter-spacing:-.045em}
h1 span{display:block;color:#dd3a44}
.tag{margin-top:22px;font-size:21px;font-weight:400;line-height:1.5;color:#52525b;max-width:530px}
.meta{margin-top:auto;padding-top:18px;border-top:1px solid rgba(20,20,20,.14);font-family:'JBM',monospace;font-size:13px;color:#52525b;max-width:580px;display:flex;gap:14px;flex-wrap:wrap}
.meta b{color:#141414;font-weight:600}
.photo{position:absolute;right:0;top:0;width:500px;height:630px;z-index:1;background:#F8F8FF}
.photo img{width:100%;height:100%;object-fit:cover;object-position:58% 50%}
.caption{position:absolute;right:18px;bottom:16px;z-index:2;font-family:'JBM',monospace;font-size:10px;color:#F8F8FF;background:rgba(20,20,20,.72);padding:6px 9px}
</style></head><body>
<div class="panel">
  <img class="logo" src="${BASE}/logo-bt.png" alt="">
  <div class="kicker">Pelayaran Samarinda sejak 1994</div>
  <h1>Charter tongkang<span>dan tugboat.</span></h1>
  <p class="tag">Angkutan batu bara dan kargo curah, kapal penumpang, kapal kargo, keagenan kapal, serta galangan kapal.</p>
  <div class="meta"><span><b>39 kapal</b></span><span>18 tugboat</span><span>18 tongkang</span><span>Samarinda, Kaltim</span></div>
</div>
<div class="photo"><img src="${BASE}/images/tug.webp" alt=""></div>
<div class="caption">Tugboat PT Bunga Teratai. Foto: dokumentasi PT Syukur Bersaudara.</div>
</body></html>`

await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(400)
await page.screenshot({ path: join(process.cwd(), 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
await browser.close()
console.log('og-image.jpg written')
