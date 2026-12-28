import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fleet, filterFleet, getFleetStats } from '../src/data/fleet.ts'
import { needOptions, templates, waLink, whatsappHref, whatsappNumber } from '../src/data/whatsapp.ts'
import { clients, content, fleetGroups, history, services } from '../src/data/content.ts'

// Fleet data integrity
assert.equal(fleet.length, 39, 'total kapal harus 39')
assert.equal(new Set(fleet.map((v) => v.name)).size, 39, 'nama kapal harus unik')

const stats = getFleetStats()
assert.deepEqual(stats, {
  total: 39,
  tugboats: 18,
  barges: 18,
  passenger: 1,
  cargo: 1,
  tanker: 1,
  tugEngineHpMin: 829,
  tugEngineHpMax: 1100,
  bargeGtMin: 3099,
  bargeGtMax: 3379,
  builtFrom: 1994,
  builtTo: 2025,
})

for (const vessel of fleet) {
  assert.ok(vessel.gt > 0, `${vessel.name}: GT harus positif`)
  assert.ok(vessel.year >= 1994 && vessel.year <= 2025, `${vessel.name}: tahun di luar rentang`)
  assert.ok(vessel.builtIn.length > 0, `${vessel.name}: tempat dibuat kosong`)
}

const motorized = fleet.filter((v) => v.type !== 'barge')
const missingEngine = motorized.filter((v) => v.engine === null).map((v) => v.name)
assert.deepEqual(missingEngine, ['TB Syukur 82', 'KM Tata Armada 01'])
const missingPower = motorized.filter((v) => v.power === null).map((v) => v.name)
assert.deepEqual(missingPower, ['KM Tata Armada 01'])

assert.deepEqual(
  filterFleet(fleet, 'passenger').map((v) => v.name),
  ['KM Prince Soya'],
)
assert.deepEqual(
  filterFleet(fleet, 'cargo').map((v) => v.name),
  ['KM Tata Armada 01'],
)
assert.deepEqual(
  filterFleet(fleet, 'tanker').map((v) => v.name),
  ['KMT Bunga Teratai'],
)
assert.equal(filterFleet(fleet, 'tugboat').length, 18)
assert.equal(filterFleet(fleet, 'barge').length, 18)
assert.equal(filterFleet(fleet, 'all').length, 39)

// WhatsApp link builder
assert.equal(whatsappNumber, '6281258070694')
assert.equal(
  waLink('6281234567890', 'Halo dunia & tes'),
  'https://wa.me/6281234567890?text=Halo%20dunia%20%26%20tes',
)
assert.throws(() => waLink('abc', 'tes'))
assert.throws(() => waLink('123', 'tes'))
assert.ok(whatsappHref('default')?.startsWith('https://wa.me/6281258070694?text='))
const decodedDefault = decodeURIComponent(whatsappHref('default')!.split('text=')[1])
assert.equal(decodedDefault, templates.default)

assert.equal(Object.keys(templates).length, 6)
assert.equal(needOptions.length, 5)
assert.deepEqual(
  needOptions.map((o) => o.key),
  ['charter-barge', 'charter-tug', 'bulk', 'passenger', 'shipyard'],
)
for (const [key, message] of Object.entries(templates)) {
  assert.ok(message.trim().length > 20, `template ${key} terlalu pendek`)
}

// Template di kode harus sama persis dengan tabel di docs/CONTENT.md
const contentMd = readFileSync(new URL('../docs/CONTENT.md', import.meta.url), 'utf8')
const documented = new Map<string, string>()
for (const line of contentMd.split(/\r?\n/)) {
  const match = line.match(/^\|\s*`([a-z-]+)`\s*\|\s*[^|]+\|\s*([^|]+?)\s*\|\s*$/)
  if (match) documented.set(match[1], match[2])
}
assert.equal(documented.size, 6, 'tabel template di docs/CONTENT.md harus 6 baris')
for (const [key, message] of Object.entries(templates)) {
  assert.equal(documented.get(key), message, `template ${key} beda dengan docs/CONTENT.md`)
}

// Content guardrails
assert.equal(services.length, 6)
assert.equal(clients.length, 5)
assert.equal(history.length, 1)
assert.equal(history[0].period, '1994')

assert.deepEqual(
  fleetGroups.map((group) => [group.key, group.count]),
  [
    ['tugboat', 18],
    ['barge', 18],
    ['passenger', 1],
    ['cargo', 1],
    ['tanker', 1],
  ],
)

const allText = JSON.stringify({ content, clients, history, services, templates, fleetGroups })
const lowerText = allText.toLowerCase()
for (const banned of ['\u2014', 'badranaya', 'kaltaqa', 'testimoni', '254', 'jasa tunda', '2002', '2004', '1970', '1982']) {
  assert.ok(!lowerText.includes(banned), `teks terlarang muncul: ${banned}`)
}
for (const vesselName of ['tb syukur', 'bg syukur', 'km prince soya', 'km tata armada', 'spob bunga teratai', 'kmt bunga teratai']) {
  assert.ok(!lowerText.includes(vesselName), `nama kapal per unit muncul di copy: ${vesselName}`)
}
assert.ok(!/\b(ISM|ISO)\b/.test(allText), 'teks terlarang muncul: ISM atau ISO')
assert.ok(!/\bmaka\b/i.test(allText), 'pola kalimat "dengan ..., maka ..." tidak boleh dipakai')
assert.ok(
  !/\bdengan\b[^.]*\b(maka|sehingga|agar|supaya|lalu)\b/i.test(allText),
  'pola kalimat "dengan ..., maka/sehingga/agar ..." tidak boleh dipakai',
)

console.log('DATA OK: 39 kapal, 6 template WhatsApp, konten lolos guardrail.')
