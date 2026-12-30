import { describe, expect, it } from 'vitest'
import { SHIPMENT_STATUSES, type Shipment } from '../shipments/shipment.ts'
import { generateShipments } from './generateShipments.ts'

const DAY_MS = 24 * 60 * 60 * 1000
const END = Date.parse('2026-12-30T09:00:00.000Z')
const START = END - 180 * DAY_MS

const shipments = generateShipments(10_000)

function ageInDays(shipment: Shipment): number {
  return (END - Date.parse(shipment.createdAt)) / DAY_MS
}

function followsAgeRule(shipment: Shipment): boolean {
  const age = ageInDays(shipment)
  const { status } = shipment
  if (age < 1) return status === 'created' || status === 'inTransit'
  if (age < 4) {
    return (
      status === 'inTransit' ||
      status === 'outForDelivery' ||
      status === 'delivered'
    )
  }
  return status === 'delivered' || status === 'returned'
}

describe('generateShipments', () => {
  it('returns the requested number of shipments', () => {
    expect(shipments).toHaveLength(10_000)
  })

  it('returns identical data on every call', () => {
    expect(generateShipments(10_000)).toEqual(shipments)
  })

  // Pinned on purpose: if the data changes by accident (seed, name lists,
  // order of random draws), this test reports it.
  it('keeps the first shipment unchanged', () => {
    expect(shipments[0]).toEqual({
      trackingNumber: 'KRG00000001',
      recipientName: 'Emine Çetin',
      originCity: 'İzmir',
      destinationCity: 'Bursa',
      status: 'delivered',
      createdAt: '2026-07-03T09:13:56.921Z',
      weightKg: 0.7,
    })
  })

  it('gives every shipment a unique tracking number', () => {
    const numbers = new Set(shipments.map((s) => s.trackingNumber))
    expect(numbers.size).toBe(10_000)
  })

  it('never ships to the origin city', () => {
    expect(shipments.filter((s) => s.originCity === s.destinationCity)).toEqual(
      [],
    )
  })

  it('orders shipments from oldest to newest within the last 180 days', () => {
    const times = shipments.map((s) => Date.parse(s.createdAt))
    expect(times.filter((time, i) => time < (times[i - 1] ?? START))).toEqual(
      [],
    )
    expect(times.filter((time) => !(time >= START && time < END))).toEqual([])
  })

  it('gives every shipment a status that fits its age', () => {
    expect(shipments.filter((s) => !followsAgeRule(s))).toEqual([])
  })

  it('uses every status at least once', () => {
    const used = new Set(shipments.map((s) => s.status))
    expect(used).toEqual(new Set(SHIPMENT_STATUSES))
  })

  it('keeps weights between 0.1 and 30 kg', () => {
    expect(
      shipments.filter((s) => !(s.weightKg >= 0.1 && s.weightKg <= 30)),
    ).toEqual([])
  })
})
