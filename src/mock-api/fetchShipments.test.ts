import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ShipmentQuery } from '../shipments/shipmentQuery.ts'
import { fetchShipments, mockApiSettings } from './fetchShipments.ts'

const query: ShipmentQuery = {
  search: '',
  status: null,
  destinationCity: null,
  sortBy: 'createdAt',
  sortDirection: 'asc',
  page: 1,
  pageSize: 5,
}

const originalSettings = { ...mockApiSettings }

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  Object.assign(mockApiSettings, originalSettings)
  vi.useRealTimers()
})

describe('fetchShipments', () => {
  it('answers only after delayMs has passed', async () => {
    const onAnswer = vi.fn()
    const request = fetchShipments(query).then(onAnswer)

    await vi.advanceTimersByTimeAsync(mockApiSettings.delayMs - 1)
    expect(onAnswer).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(1)
    await request
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({ totalCount: 10_000 }),
    )
  })

  it('rejects while shouldFail is true and succeeds after that', async () => {
    mockApiSettings.shouldFail = true
    const failing = expect(fetchShipments(query)).rejects.toThrow(Error)
    await vi.advanceTimersByTimeAsync(mockApiSettings.delayMs)
    await failing

    mockApiSettings.shouldFail = false
    const succeeding = fetchShipments(query)
    await vi.advanceTimersByTimeAsync(mockApiSettings.delayMs)
    await expect(succeeding).resolves.toHaveProperty('items.length', 5)
  })
})
