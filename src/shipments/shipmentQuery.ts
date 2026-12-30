import type { Shipment, ShipmentStatus } from './shipment.ts'

export const SHIPMENT_SORT_FIELDS = [
  'createdAt',
  'recipientName',
  'destinationCity',
  'weightKg',
] as const

export type ShipmentSortField = (typeof SHIPMENT_SORT_FIELDS)[number]

export type SortDirection = 'asc' | 'desc'

export interface ShipmentQuery {
  search: string
  /** null means "no filter". */
  status: ShipmentStatus | null
  /** null means "no filter". */
  destinationCity: string | null
  sortBy: ShipmentSortField
  sortDirection: SortDirection
  /** Starts at 1. */
  page: number
  pageSize: number
}

export interface ShipmentPage {
  items: Shipment[]
  /** Number of all matches, not only of this page. */
  totalCount: number
}
