import { describe, expect, it } from 'vitest'
import { parseLocale } from './locale.ts'

describe('parseLocale', () => {
  it.each(['tr', 'en'] as const)('accepts the stored value "%s"', (value) => {
    expect(parseLocale(value)).toBe(value)
  })

  it.each([null, '', 'de', 'EN'])('falls back to Turkish for %j', (value) => {
    expect(parseLocale(value)).toBe('tr')
  })
})
