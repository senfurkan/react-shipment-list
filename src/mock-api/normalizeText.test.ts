import { describe, expect, it } from 'vitest'
import { normalizeText } from './normalizeText.ts'

describe('normalizeText', () => {
  it.each(['Işıl', 'IŞIL', 'ışıl', 'isil'])('turns %s into isil', (text) => {
    expect(normalizeText(text)).toBe('isil')
  })

  it.each(['İREM', 'irem'])('turns %s into irem', (text) => {
    expect(normalizeText(text)).toBe('irem')
  })

  it('removes surrounding spaces but keeps inner ones', () => {
    expect(normalizeText('  Ayşe Koç  ')).toBe('ayse koc')
  })
})
