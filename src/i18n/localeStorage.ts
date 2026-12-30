import { parseLocale, type Locale } from './locale.ts'

const STORAGE_KEY = 'react-shipment-list.locale'

// Even accessing `localStorage` can throw (for example when the browser blocks
// site data), so the whole access is inside `try`.
export function readStoredLocale(): Locale {
  let storedValue: string | null = null
  try {
    storedValue = localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage is unavailable: continue as on a first visit.
  }
  return parseLocale(storedValue)
}

export function storeLocale(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // The choice still applies to this visit; it is just not remembered.
  }
}
