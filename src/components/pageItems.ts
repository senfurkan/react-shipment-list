export type PageItem = number | 'startGap' | 'endGap'

// Every long list shows this many entries, so that the buttons do not move
// while the user clicks through the pages.
const MAX_ITEMS = 7
// Numbers in a row when only one side has a gap: all entries except that gap
// and the page at the far end.
const EDGE_RUN = MAX_ITEMS - 2

function range(first: number, last: number): number[] {
  return Array.from({ length: last - first + 1 }, (_, index) => first + index)
}

export function getPageItems(page: number, pageCount: number): PageItem[] {
  if (pageCount <= MAX_ITEMS) {
    return range(1, pageCount)
  }

  if (page < EDGE_RUN) {
    return [...range(1, EDGE_RUN), 'endGap', pageCount]
  }

  const endRunStart = pageCount - EDGE_RUN + 1
  if (page > endRunStart) {
    return [1, 'startGap', ...range(endRunStart, pageCount)]
  }

  return [1, 'startGap', page - 1, page, page + 1, 'endGap', pageCount]
}
