import { formatDateTime, formatWeight } from '../i18n/format.ts'
import { useI18n } from '../i18n/useI18n.ts'
import type { Shipment } from '../shipments/shipment.ts'

export function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  const { locale, t } = useI18n()

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <caption className="sr-only">{t('shipments.caption')}</caption>
        <thead className="border-b border-line text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.trackingNumber')}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.recipient')}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.origin')}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.destination')}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.status')}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t('column.created')}
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              {t('column.weight')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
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
