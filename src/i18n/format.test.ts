import { describe, expect, it } from 'vitest'
import { formatDateTime, formatNumber, formatWeight } from './format.ts'

describe('formatNumber', () => {
  it('groups thousands the way each language does', () => {
    expect(formatNumber('tr', 10_000)).toBe('10.000')
    expect(formatNumber('en', 10_000)).toBe('10,000')
  })
})

describe('formatWeight', () => {
  it('shows one decimal and the unit', () => {
    expect(formatWeight('tr', 8.4)).toBe('8,4 kg')
    expect(formatWeight('en', 8.4)).toBe('8.4 kg')
  })

  it('keeps the decimal of a whole number', () => {
    expect(formatWeight('tr', 8)).toBe('8,0 kg')
    expect(formatWeight('en', 8)).toBe('8.0 kg')
  })
})

describe('formatDateTime', () => {
  // Already 30 December in Istanbul, still 29 December in UTC.
  const lateEvening = '2026-12-29T22:30:00.000Z'

  // The day is matched at the start, because "30" also appears in the minutes.
  it('shows the Istanbul day and time in Turkish', () => {
    const text = formatDateTime('tr', lateEvening)

    expect(text).toMatch(/^30 Ara 2026/)
    expect(text).toContain('01:30')
  })

  it('shows the Istanbul day and time in English', () => {
    const text = formatDateTime('en', lateEvening)

    expect(text).toMatch(/^30 Dec 2026/)
    expect(text).toContain('01:30')
  })
})
