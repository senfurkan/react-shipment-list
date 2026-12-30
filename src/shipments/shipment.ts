export const SHIPMENT_STATUSES = [
  'created',
  'inTransit',
  'outForDelivery',
  'delivered',
  'returned',
] as const

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number]

export interface Shipment {
  trackingNumber: string
  recipientName: string
  originCity: string
  destinationCity: string
  status: ShipmentStatus
  /** ISO 8601, UTC. */
  createdAt: string
  weightKg: number
}
