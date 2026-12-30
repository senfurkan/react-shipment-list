import { useGetShipmentsQuery } from '../api/shipmentsApi.ts'
import { formatNumber } from '../i18n/format.ts'
import { useI18n } from '../i18n/useI18n.ts'
import type { ShipmentQuery } from '../shipments/shipmentQuery.ts'
import { ShipmentTable } from './ShipmentTable.tsx'

const FIRST_PAGE_QUERY: ShipmentQuery = {
  search: '',
  status: null,
  destinationCity: null,
  sortBy: 'createdAt',
  sortDirection: 'desc',
  page: 1,
  pageSize: 20,
}

export function ShipmentList() {
  const { locale, t } = useI18n()
  const { data, isError } = useGetShipmentsQuery(FIRST_PAGE_QUERY)

  if (isError) {
    return (
      <p role="alert" className="mt-6 text-danger">
        {t('shipments.error')}
      </p>
    )
  }

  if (!data) {
    return (
      <p role="status" className="mt-6 text-ink-muted">
        {t('shipments.loading')}
      </p>
    )
  }

  return (
    <div className="mt-6">
      <p className="mb-2 text-sm text-ink-muted">
        {t('shipments.total')}: {formatNumber(locale, data.totalCount)}
      </p>
      <ShipmentTable shipments={data.items} />
    </div>
  )
}
