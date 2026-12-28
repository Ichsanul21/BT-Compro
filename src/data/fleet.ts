export type VesselType = 'tugboat' | 'barge' | 'passenger' | 'cargo' | 'tanker'
export type FleetCategory = VesselType | 'all'

export interface Vessel {
  name: string
  type: VesselType
  gt: number
  year: number
  builtIn: string
  engine: string | null
  power: string | null
}

export const fleet: readonly Vessel[] = [
  { name: 'TB Syukur 01', type: 'tugboat', gt: 198, year: 1997, builtIn: 'Samarinda', engine: 'Yanmar 12 LAAK-UTE', power: '2 x 1030 HP' },
  { name: 'TB Syukur 03', type: 'tugboat', gt: 250, year: 2012, builtIn: 'Samarinda', engine: 'Yanmar 6EY17W', power: '2 x 1100 HP' },
  { name: 'TB Syukur 11', type: 'tugboat', gt: 246, year: 2012, builtIn: 'Samarinda', engine: 'Yanmar 6EY17W', power: '2 x 1100 HP' },
  { name: 'TB Syukur 23', type: 'tugboat', gt: 196, year: 2008, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 30', type: 'tugboat', gt: 187, year: 2009, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 32', type: 'tugboat', gt: 263, year: 2009, builtIn: 'Samarinda', engine: 'Yanmar 6RY17', power: '2 x 1000 HP' },
  { name: 'TB Syukur 36', type: 'tugboat', gt: 278, year: 2010, builtIn: 'Samarinda', engine: 'Yanmar 6RY17', power: '2 x 1000 HP' },
  { name: 'TB Syukur 45', type: 'tugboat', gt: 260, year: 2018, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 51', type: 'tugboat', gt: 260, year: 2020, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 52', type: 'tugboat', gt: 264, year: 2019, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 54', type: 'tugboat', gt: 261, year: 2018, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 56', type: 'tugboat', gt: 262, year: 2019, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 58', type: 'tugboat', gt: 260, year: 2020, builtIn: 'Samarinda', engine: 'Yanmar 6 AYM-ETE', power: '2 x 829 HP' },
  { name: 'TB Syukur 62', type: 'tugboat', gt: 285, year: 2021, builtIn: 'Samarinda', engine: 'Yanmar 6 AYEM-GT', power: '2 x 1008 HP' },
  { name: 'TB Syukur 70', type: 'tugboat', gt: 232, year: 2023, builtIn: 'Samarinda', engine: 'Yanmar 6 AYMWET', power: '2 x 829 HP' },
  { name: 'TB Syukur 75', type: 'tugboat', gt: 274, year: 2023, builtIn: 'Samarinda', engine: 'Yanmar 6EY17W', power: '2 x 1100 HP' },
  { name: 'TB Syukur 78', type: 'tugboat', gt: 274, year: 2023, builtIn: 'Samarinda', engine: 'Mitsubishi S6R2-T2 MTKL3L-L', power: '2 x 1018 HP' },
  { name: 'TB Syukur 82', type: 'tugboat', gt: 231, year: 2025, builtIn: 'Samarinda', engine: null, power: '2 x 829 HP' },

  { name: 'BG Syukur 03', type: 'barge', gt: 3100, year: 2007, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 06', type: 'barge', gt: 3103, year: 2012, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 07', type: 'barge', gt: 3107, year: 2012, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 09', type: 'barge', gt: 3103, year: 2013, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 29', type: 'barge', gt: 3107, year: 2010, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 37', type: 'barge', gt: 3107, year: 2010, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 47', type: 'barge', gt: 3173, year: 2019, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 49', type: 'barge', gt: 3379, year: 2018, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 53', type: 'barge', gt: 3117, year: 2019, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 55', type: 'barge', gt: 3173, year: 2019, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 57', type: 'barge', gt: 3173, year: 2020, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 59', type: 'barge', gt: 3117, year: 2021, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 61', type: 'barge', gt: 3117, year: 2022, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 115', type: 'barge', gt: 3103, year: 2013, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 71', type: 'barge', gt: 3099, year: 2023, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 73', type: 'barge', gt: 3099, year: 2025, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 80', type: 'barge', gt: 3178, year: 2023, builtIn: 'Batam', engine: null, power: null },
  { name: 'BG Syukur 81', type: 'barge', gt: 3204, year: 2024, builtIn: 'Batam', engine: null, power: null },

  { name: 'KM Prince Soya', type: 'passenger', gt: 3655, year: 1994, builtIn: 'Jepang', engine: 'Daihatsu 8 DLM-32', power: '2 x 3000 PS' },
  { name: 'KM Tata Armada 01', type: 'cargo', gt: 1462, year: 1995, builtIn: 'Batam', engine: null, power: null },
  { name: 'KMT Bunga Teratai', type: 'tanker', gt: 66, year: 2001, builtIn: 'Samarinda', engine: 'Mitsubishi', power: '1 x 170 PS' },
]

export interface FleetStats {
  total: number
  tugboats: number
  barges: number
  passenger: number
  cargo: number
  tanker: number
  tugEngineHpMin: number
  tugEngineHpMax: number
  bargeGtMin: number
  bargeGtMax: number
  builtFrom: number
  builtTo: number
}

export function filterFleet(vessels: readonly Vessel[], category: FleetCategory): Vessel[] {
  if (category === 'all') return [...vessels]
  return vessels.filter((vessel) => vessel.type === category)
}

export function getFleetStats(vessels: readonly Vessel[] = fleet): FleetStats {
  let tugboats = 0
  let barges = 0
  let passenger = 0
  let cargo = 0
  let tanker = 0
  let tugEngineHpMin = Number.POSITIVE_INFINITY
  let tugEngineHpMax = 0
  let bargeGtMin = Number.POSITIVE_INFINITY
  let bargeGtMax = 0
  let builtFrom = Number.POSITIVE_INFINITY
  let builtTo = 0

  for (const vessel of vessels) {
    if (vessel.type === 'tugboat') {
      tugboats += 1
      const match = vessel.power?.match(/^2 x (\d+) HP$/)
      if (match) {
        const hp = Number(match[1])
        tugEngineHpMin = Math.min(tugEngineHpMin, hp)
        tugEngineHpMax = Math.max(tugEngineHpMax, hp)
      }
    } else if (vessel.type === 'barge') {
      barges += 1
      bargeGtMin = Math.min(bargeGtMin, vessel.gt)
      bargeGtMax = Math.max(bargeGtMax, vessel.gt)
    } else if (vessel.type === 'passenger') {
      passenger += 1
    } else if (vessel.type === 'cargo') {
      cargo += 1
    } else {
      tanker += 1
    }
    builtFrom = Math.min(builtFrom, vessel.year)
    builtTo = Math.max(builtTo, vessel.year)
  }

  return {
    total: vessels.length,
    tugboats,
    barges,
    passenger,
    cargo,
    tanker,
    tugEngineHpMin,
    tugEngineHpMax,
    bargeGtMin,
    bargeGtMax,
    builtFrom,
    builtTo,
  }
}
