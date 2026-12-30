import type { ShipmentQuery, ShipmentSortField } from './shipmentQuery.ts'

export type ShipmentSort = Pick<ShipmentQuery, 'sortBy' | 'sortDirection'>

export function getNextSort(
  current: ShipmentSort,
  field: ShipmentSortField,
): ShipmentSort {
  if (current.sortBy === field) {
    return {
      sortBy: field,
      sortDirection: current.sortDirection === 'asc' ? 'desc' : 'asc',
    }
  }

  // For dates the newest records are usually the interesting ones.
  return {
    sortBy: field,
    sortDirection: field === 'createdAt' ? 'desc' : 'asc',
  }
}
