import { useState } from 'react'
import { useGetShipmentsQuery } from '../api/shipmentsApi.ts'
import { formatNumber } from '../i18n/format.ts'
import { useI18n } from '../i18n/useI18n.ts'
import type {
  ShipmentQuery,
  ShipmentSortField,
} from '../shipments/shipmentQuery.ts'
import { getNextSort } from '../shipments/shipmentSort.ts'
import { Pagination } from './Pagination.tsx'
import { ShipmentTable } from './ShipmentTable.tsx'

const INITIAL_QUERY: ShipmentQuery = {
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
  const [query, setQuery] = useState(INITIAL_QUERY)
  // `data` keeps the previous result while the next one loads, so the table
  // does not disappear between pages.
  const { data, isError, isFetching } = useGetShipmentsQuery(query)

  const handleSort = (field: ShipmentSortField) => {
    setQuery((current) => ({
      ...current,
      ...getNextSort(current, field),
      page: 1,
    }))
  }

  const handlePageChange = (page: number) => {
    setQuery((current) => ({ ...current, page }))
  }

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
      <ShipmentTable
        shipments={data.items}
        sort={query}
        onSort={handleSort}
        isUpdating={isFetching}
      />
      <Pagination
        page={query.page}
        pageCount={Math.ceil(data.totalCount / query.pageSize)}
        onPageChange={handlePageChange}
      />
    </div>
  )
}
