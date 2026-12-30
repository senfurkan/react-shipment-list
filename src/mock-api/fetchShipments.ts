import type { Shipment } from '../shipments/shipment.ts'
import type { ShipmentPage, ShipmentQuery } from '../shipments/shipmentQuery.ts'
import { generateShipments } from './generateShipments.ts'
import { queryShipments } from './queryShipments.ts'

const SHIPMENT_COUNT = 10_000

// Mutable so that tests and the browser console can try slow and failing
// responses.
export const mockApiSettings = { delayMs: 400, shouldFail: false }

// Generated on demand, so that loading the module stays cheap.
let shipments: Shipment[] | undefined

export async function fetchShipments(
  query: ShipmentQuery,
): Promise<ShipmentPage> {
  // Copied now, so that later changes do not affect a running request.
  const { delayMs, shouldFail } = mockApiSettings

  await new Promise((resolve) => setTimeout(resolve, delayMs))

  if (shouldFail) {
    throw new Error('Mock API request failed')
  }

  shipments ??= generateShipments(SHIPMENT_COUNT)
  return queryShipments(shipments, query)
}
