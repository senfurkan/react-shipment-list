import type { ShipmentSortField } from '../shipments/shipmentQuery.ts'
import type { ShipmentSort } from '../shipments/shipmentSort.ts'

interface SortableHeaderProps {
  label: string
  field: ShipmentSortField
  sort: ShipmentSort
  onSort: (field: ShipmentSortField) => void
  align?: 'left' | 'right'
}

export function SortableHeader({
  label,
  field,
  sort,
  onSort,
  align = 'left',
}: SortableHeaderProps) {
  const direction = sort.sortBy === field ? sort.sortDirection : null
  const ariaSort =
    direction === null
      ? undefined
      : direction === 'asc'
        ? 'ascending'
        : 'descending'
  const arrow = direction === null ? '↕' : direction === 'asc' ? '↑' : '↓'

  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className={`px-4 py-1 font-medium ${align === 'right' ? 'text-right' : ''}`}
    >
      <button
        type="button"
        onClick={() => {
          onSort(field)
        }}
        className="focus-ring color-transition -mx-2 inline-flex items-center gap-1 rounded-md px-2 py-2 font-medium hover:text-ink"
      >
        {label}
        <span aria-hidden="true" className="inline-block w-3 text-center">
          {arrow}
        </span>
      </button>
    </th>
  )
}
