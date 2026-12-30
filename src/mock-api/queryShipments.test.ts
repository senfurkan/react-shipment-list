import { describe, expect, it } from 'vitest'
import type { Shipment } from '../shipments/shipment.ts'
import type { ShipmentQuery } from '../shipments/shipmentQuery.ts'
import { queryShipments } from './queryShipments.ts'

function shipment(
  id: number,
  recipientName: string,
  destinationCity: string,
  status: Shipment['status'],
  weightKg: number,
): Shipment {
  return {
    trackingNumber: `KRG0000000${String(id)}`,
    recipientName,
    originCity: 'İzmir',
    destinationCity,
    status,
    createdAt: `2026-12-0${String(id)}T09:00:00.000Z`,
    weightKg,
  }
}

// Deliberately not in tracking number order, so that a missing tie-breaker
// cannot pass by accident.
const shipments: readonly Shipment[] = [
  shipment(4, 'Işıl Demir', 'Denizli', 'delivered', 2.5),
  shipment(1, 'Ahmet Yılmaz', 'Ankara', 'delivered', 10),
  shipment(6, 'Zeynep Kaya', 'Ceyhan', 'inTransit', 2.5),
  shipment(2, 'İrem Çelik', 'Ankara', 'created', 2.5),
  shipment(5, 'Mehmet Şahin', 'Çorum', 'returned', 0.5),
  shipment(3, 'Ayşe Koç', 'Ankara', 'delivered', 30),
]

const defaultQuery: ShipmentQuery = {
  search: '',
  status: null,
  destinationCity: null,
  sortBy: 'createdAt',
  sortDirection: 'asc',
  page: 1,
  pageSize: 10,
}

function run(changes: Partial<ShipmentQuery> = {}) {
  const { items, totalCount } = queryShipments(shipments, {
    ...defaultQuery,
    ...changes,
  })
  // The last digit is enough to identify a shipment in the list above.
  return {
    ids: items.map((s) => Number(s.trackingNumber.slice(-1))),
    totalCount,
  }
}

describe('queryShipments', () => {
  it('returns everything when there is no search and no filter', () => {
    expect(run()).toEqual({ ids: [1, 2, 3, 4, 5, 6], totalCount: 6 })
  })

  it('searches by name without Turkish letters', () => {
    expect(run({ search: 'sahin' })).toEqual({ ids: [5], totalCount: 1 })
    expect(run({ search: 'isil' })).toEqual({ ids: [4], totalCount: 1 })
  })

  it('searches by part of a tracking number', () => {
    expect(run({ search: 'g00000005' })).toEqual({ ids: [5], totalCount: 1 })
  })

  it('filters by status', () => {
    expect(run({ status: 'delivered' }).ids).toEqual([1, 3, 4])
  })

  it('filters by destination city', () => {
    expect(run({ destinationCity: 'Ankara' }).ids).toEqual([1, 2, 3])
  })

  it('combines search and filters with AND', () => {
    const filters = { status: 'delivered', destinationCity: 'Ankara' } as const

    expect(run(filters).ids).toEqual([1, 3])
    expect(run({ ...filters, search: 'koc' }).ids).toEqual([3])
  })

  it('returns an empty page when nothing matches', () => {
    expect(run({ search: 'nobody' })).toEqual({ ids: [], totalCount: 0 })
  })

  it('sorts text in both directions', () => {
    const sortBy = 'recipientName'

    // In Turkish, dotless I comes before dotted İ.
    expect(run({ sortBy }).ids).toEqual([1, 3, 4, 2, 5, 6])
    expect(run({ sortBy, sortDirection: 'desc' }).ids).toEqual([
      6, 5, 2, 4, 3, 1,
    ])
  })

  it('sorts weight as a number in both directions', () => {
    const sortBy = 'weightKg'

    expect(run({ sortBy }).ids).toEqual([5, 2, 4, 6, 1, 3])
    expect(run({ sortBy, sortDirection: 'desc' }).ids).toEqual([
      3, 1, 2, 4, 6, 5,
    ])
  })

  it('sorts by creation time in both directions', () => {
    expect(run({ sortDirection: 'desc' }).ids).toEqual([6, 5, 4, 3, 2, 1])
  })

  it('uses Turkish order: Ç comes after C and before D', () => {
    expect(run({ sortBy: 'destinationCity' }).ids).toEqual([1, 2, 3, 6, 5, 4])
  })

  it('orders equal records by tracking number in both directions', () => {
    const sortBy = 'destinationCity'

    expect(run({ sortBy, destinationCity: 'Ankara' }).ids).toEqual([1, 2, 3])
    expect(
      run({ sortBy, destinationCity: 'Ankara', sortDirection: 'desc' }).ids,
    ).toEqual([1, 2, 3])
  })

  it('returns the second page with the total of all matches', () => {
    expect(run({ page: 2, pageSize: 4 })).toEqual({
      ids: [5, 6],
      totalCount: 6,
    })
  })

  it('returns no items past the last page but keeps the total', () => {
    expect(run({ page: 3, pageSize: 4 })).toEqual({ ids: [], totalCount: 6 })
  })

  it('does not change the input array', () => {
    const input = [...shipments]

    queryShipments(input, { ...defaultQuery, sortBy: 'weightKg' })

    expect(input).toEqual(shipments)
  })
})
