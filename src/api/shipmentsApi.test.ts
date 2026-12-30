import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchShipments, mockApiSettings } from '../mock-api/fetchShipments.ts'
import type { ShipmentQuery } from '../shipments/shipmentQuery.ts'
import { createAppStore } from '../store/createAppStore.ts'
import { shipmentsApi } from './shipmentsApi.ts'

// The real implementation still runs; the spy only counts the calls.
vi.mock('../mock-api/fetchShipments.ts', { spy: true })

const query: ShipmentQuery = {
  search: '',
  status: null,
  destinationCity: null,
  sortBy: 'createdAt',
  sortDirection: 'desc',
  page: 1,
  pageSize: 20,
}

const originalSettings = { ...mockApiSettings }

beforeEach(() => {
  mockApiSettings.delayMs = 0
  vi.mocked(fetchShipments).mockClear()
})

afterEach(() => {
  Object.assign(mockApiSettings, originalSettings)
})

function requestShipments(store: ReturnType<typeof createAppStore>) {
  return store.dispatch(shipmentsApi.endpoints.getShipments.initiate(query))
}

describe('getShipments', () => {
  it('returns the first page and the total count', async () => {
    const result = await requestShipments(createAppStore())

    expect(result.data?.items).toHaveLength(20)
    expect(result.data?.totalCount).toBe(10_000)
  })

  it('returns a plain object as the error when the API fails', async () => {
    mockApiSettings.shouldFail = true

    const result = await requestShipments(createAppStore())

    expect(result.error).toStrictEqual({ message: 'Mock API request failed' })
  })

  it('calls the API once when the same query is asked twice', async () => {
    const store = createAppStore()

    await requestShipments(store)
    const second = await requestShipments(store)

    expect(second.data?.items).toHaveLength(20)
    expect(fetchShipments).toHaveBeenCalledTimes(1)
  })
})
