import type { Shipment, ShipmentStatus } from '../shipments/shipment.ts'
import { createRandom, pick } from './random.ts'
import {
  FIRST_NAMES,
  LAST_NAMES,
  MAJOR_CITIES,
  OTHER_CITIES,
} from './sampleNames.ts'

const SEED = 20261230
const DAY_MS = 24 * 60 * 60 * 1000
const PERIOD_MS = 180 * DAY_MS
// Fixed rather than "now", so that ages and statuses never drift.
const END_MS = Date.parse('2026-12-30T09:00:00.000Z')

const MAJOR_CITY_SHARE = 0.4
const RETURNED_SHARE = 0.05
const MIN_WEIGHT_KG = 0.1
const MAX_WEIGHT_KG = 30

function pickCity(random: () => number): string {
  const cities = random() < MAJOR_CITY_SHARE ? MAJOR_CITIES : OTHER_CITIES
  return pick<string>(random, cities)
}

function pickStatus(random: () => number, ageMs: number): ShipmentStatus {
  if (ageMs < DAY_MS) {
    return pick(random, ['created', 'inTransit'])
  }
  if (ageMs < 4 * DAY_MS) {
    return pick(random, ['inTransit', 'outForDelivery', 'delivered'])
  }
  return random() < RETURNED_SHARE ? 'returned' : 'delivered'
}

function pickWeightKg(random: () => number): number {
  // Cubing pushes values towards zero, so light parcels are more common.
  const kg = MIN_WEIGHT_KG + random() ** 3 * (MAX_WEIGHT_KG - MIN_WEIGHT_KG)
  return Math.round(kg * 10) / 10
}

export function generateShipments(count: number): Shipment[] {
  const random = createRandom(SEED)
  const startMs = END_MS - PERIOD_MS
  const sliceMs = PERIOD_MS / count

  return Array.from({ length: count }, (_, index) => {
    // One moment inside each slice keeps the list ordered without sorting.
    const createdMs = startMs + Math.floor((index + random()) * sliceMs)
    const originCity = pickCity(random)
    let destinationCity = pickCity(random)
    while (destinationCity === originCity) {
      destinationCity = pickCity(random)
    }

    return {
      trackingNumber: `KRG${String(index + 1).padStart(8, '0')}`,
      recipientName: `${pick(random, FIRST_NAMES)} ${pick(random, LAST_NAMES)}`,
      originCity,
      destinationCity,
      status: pickStatus(random, END_MS - createdMs),
      createdAt: new Date(createdMs).toISOString(),
      weightKg: pickWeightKg(random),
    }
  })
}
