import { formatDateTime, formatWeight } from '../i18n/format.ts'
import { useI18n } from '../i18n/useI18n.ts'
import type { Shipment } from '../shipments/shipment.ts'
import type { ShipmentSortField } from '../shipments/shipmentQuery.ts'
import type { ShipmentSort } from '../shipments/shipmentSort.ts'
import { SortableHeader } from './SortableHeader.tsx'

interface ShipmentTableProps {
  shipments: Shipment[]
  sort: ShipmentSort
  onSort: (field: ShipmentSortField) => void
  isUpdating: boolean
}

export function ShipmentTable({
  shipments,
  sort,
  onSort,
  isUpdating,
}: ShipmentTableProps) {
  const { locale, t } = useI18n()

  return (
    <div className="card overflow-x-auto">
      <table
        aria-busy={isUpdating}
        className="w-full text-left text-sm whitespace-nowrap"
      >
        <caption className="sr-only">{t('shipments.caption')}</caption>
        <thead className="border-b border-line text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.trackingNumber')}
            </th>
            <SortableHeader
              label={t('column.recipient')}
              field="recipientName"
              sort={sort}
              onSort={onSort}
            />
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.origin')}
            </th>
            <SortableHeader
              label={t('column.destination')}
              field="destinationCity"
              sort={sort}
              onSort={onSort}
            />
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.status')}
            </th>
            <SortableHeader
              label={t('column.created')}
              field="createdAt"
              sort={sort}
              onSort={onSort}
            />
            <SortableHeader
              label={t('column.weight')}
              field="weightKg"
              sort={sort}
              onSort={onSort}
              align="right"
            />
          </tr>
        </thead>
        <tbody
          className={`divide-y divide-line transition-opacity motion-reduce:transition-none ${isUpdating ? 'opacity-60' : ''}`}
        >
          {shipments.map((shipment) => (
            <tr key={shipment.trackingNumber}>
              <th scope="row" className="px-4 py-3 font-medium">
                {shipment.trackingNumber}
              </th>
              <td className="px-4 py-3">{shipment.recipientName}</td>
              <td className="px-4 py-3">{shipment.originCity}</td>
              <td className="px-4 py-3">{shipment.destinationCity}</td>
              <td className="px-4 py-3">{t(`status.${shipment.status}`)}</td>
              <td className="px-4 py-3">
                <time dateTime={shipment.createdAt}>
                  {formatDateTime(locale, shipment.createdAt)}
                </time>
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatWeight(locale, shipment.weightKg)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
