import { describe, expect, it } from 'vitest'
import { getNextSort } from './shipmentSort.ts'

describe('getNextSort', () => {
  it('flips ascending to descending for the same field', () => {
    expect(
      getNextSort({ sortBy: 'weightKg', sortDirection: 'asc' }, 'weightKg'),
    ).toEqual({ sortBy: 'weightKg', sortDirection: 'desc' })
  })

  it('flips descending to ascending for the same field', () => {
    expect(
      getNextSort({ sortBy: 'createdAt', sortDirection: 'desc' }, 'createdAt'),
    ).toEqual({ sortBy: 'createdAt', sortDirection: 'asc' })
  })

  it.each(['recipientName', 'destinationCity', 'weightKg'] as const)(
    'starts ascending on the new field %s',
    (field) => {
      expect(
        getNextSort({ sortBy: 'createdAt', sortDirection: 'desc' }, field),
      ).toEqual({ sortBy: field, sortDirection: 'asc' })
    },
  )

  it('starts with the newest first on createdAt', () => {
    expect(
      getNextSort({ sortBy: 'weightKg', sortDirection: 'asc' }, 'createdAt'),
    ).toEqual({ sortBy: 'createdAt', sortDirection: 'desc' })
  })
})
