import { describe, expect, it } from 'vitest'
import { getPageItems } from './pageItems.ts'

describe('getPageItems', () => {
  it('returns the only page', () => {
    expect(getPageItems(1, 1)).toEqual([1])
  })

  it('returns all numbers for 7 pages', () => {
    expect(getPageItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it.each([
    [1, [1, 2, 3, 4, 5, 'endGap', 8]],
    [4, [1, 2, 3, 4, 5, 'endGap', 8]],
    [5, [1, 'startGap', 4, 5, 6, 7, 8]],
    [8, [1, 'startGap', 4, 5, 6, 7, 8]],
  ])('skips numbers for page %i of 8', (page, expected) => {
    expect(getPageItems(page, 8)).toEqual(expected)
  })

  it.each([
    [1, [1, 2, 3, 4, 5, 'endGap', 500]],
    [4, [1, 2, 3, 4, 5, 'endGap', 500]],
    [5, [1, 'startGap', 4, 5, 6, 'endGap', 500]],
    [10, [1, 'startGap', 9, 10, 11, 'endGap', 500]],
    [496, [1, 'startGap', 495, 496, 497, 'endGap', 500]],
    [497, [1, 'startGap', 496, 497, 498, 499, 500]],
    [500, [1, 'startGap', 496, 497, 498, 499, 500]],
  ])('returns the items for page %i of 500', (page, expected) => {
    expect(getPageItems(page, 500)).toEqual(expected)
  })

  it('always has 7 unique entries including the current page', () => {
    for (let page = 1; page <= 500; page++) {
      const items = getPageItems(page, 500)

      expect(items).toHaveLength(7)
      expect(items).toContain(page)
      expect(new Set(items).size).toBe(7)
    }
  })
})
