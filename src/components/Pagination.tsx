import { formatNumber } from '../i18n/format.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { getPageItems } from './pageItems.ts'

interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

const BUTTON_CLASS =
  'focus-ring color-transition h-10 min-w-10 rounded-md border px-3 text-sm font-medium'
const STEP_CLASS = `${BUTTON_CLASS} border-line bg-surface enabled:hover:text-accent disabled:opacity-50`

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  const { locale, t } = useI18n()

  if (pageCount <= 1) {
    return null
  }

  return (
    <nav
      aria-label={t('pagination.label')}
      className="mt-4 flex items-center justify-between gap-2 sm:justify-center"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => {
          onPageChange(page - 1)
        }}
        className={STEP_CLASS}
      >
        {t('pagination.previous')}
      </button>
      <span className="text-sm text-ink-muted tabular-nums sm:hidden">
        {formatNumber(locale, page)} / {formatNumber(locale, pageCount)}
      </span>
      <ul className="hidden gap-1 tabular-nums sm:flex">
        {getPageItems(page, pageCount).map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                aria-label={`${t('pagination.page')} ${formatNumber(locale, item)}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => {
                  onPageChange(item)
                }}
                className={`${BUTTON_CLASS} border-transparent text-ink-muted hover:text-ink aria-[current=page]:border-accent aria-[current=page]:bg-accent-subtle aria-[current=page]:font-semibold aria-[current=page]:text-accent`}
              >
                {formatNumber(locale, item)}
              </button>
            </li>
          ) : (
            <li
              key={item}
              aria-hidden="true"
              className="flex h-10 min-w-10 items-center justify-center text-ink-muted"
            >
              …
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => {
          onPageChange(page + 1)
        }}
        className={STEP_CLASS}
      >
        {t('pagination.next')}
      </button>
    </nav>
  )
}
