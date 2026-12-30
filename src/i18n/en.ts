import type { Dictionary } from './tr.ts'

// The annotation makes TypeScript reject both missing and extra keys.
export const en: Dictionary = {
  'app.title': 'Shipment list',
  'app.description': 'Search, filter and sort shipment records on one screen.',
  'languageSwitcher.label': 'Language selection',
  'shipments.caption': 'Shipments',
  'shipments.loading': 'Loading shipments…',
  'shipments.error': 'Shipments could not be loaded.',
  'shipments.total': 'Total records',
  'pagination.label': 'Pagination',
  'pagination.previous': 'Previous',
  'pagination.next': 'Next',
  'pagination.page': 'Page',
  'column.trackingNumber': 'Tracking number',
  'column.recipient': 'Recipient',
  'column.origin': 'Origin',
  'column.destination': 'Destination',
  'column.status': 'Status',
  'column.created': 'Created',
  'column.weight': 'Weight',
  'status.created': 'Created',
  'status.inTransit': 'In transit',
  'status.outForDelivery': 'Out for delivery',
  'status.delivered': 'Delivered',
  'status.returned': 'Returned',
}
