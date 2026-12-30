import type { Shipment } from '../shipments/shipment.ts'
import type {
  ShipmentPage,
  ShipmentQuery,
  ShipmentSortField,
} from '../shipments/shipmentQuery.ts'
import { normalizeText } from './normalizeText.ts'

const collator = new Intl.Collator('tr')

function compareBy(field: ShipmentSortField, a: Shipment, b: Shipment): number {
  return field === 'weightKg'
    ? a.weightKg - b.weightKg
    : collator.compare(a[field], b[field])
}

export function queryShipments(
  shipments: readonly Shipment[],
  query: ShipmentQuery,
): ShipmentPage {
  const { status, destinationCity, sortBy, page, pageSize } = query
  const search = normalizeText(query.search)
  const direction = query.sortDirection === 'asc' ? 1 : -1

  const matches = shipments.filter(
    (shipment) =>
      (status === null || shipment.status === status) &&
      (destinationCity === null ||
        shipment.destinationCity === destinationCity) &&
      (search === '' ||
        normalizeText(shipment.trackingNumber).includes(search) ||
        normalizeText(shipment.recipientName).includes(search)),
  )

  // Sorting in place is safe: filter has already made a copy.
  matches.sort(
    (a, b) =>
      direction * compareBy(sortBy, a, b) ||
      // Without a fixed tie-breaker the order of equal records is not defined
      // by the query, and a real database could repeat or skip records between
      // pages.
      collator.compare(a.trackingNumber, b.trackingNumber),
  )

  const start = (page - 1) * pageSize
  return {
    items: matches.slice(start, start + pageSize),
    totalCount: matches.length,
  }
}
