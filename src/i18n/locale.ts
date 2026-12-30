export const SUPPORTED_LOCALES = ['tr', 'en'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'tr'

export function parseLocale(storedValue: string | null): Locale {
  return (
    SUPPORTED_LOCALES.find((locale) => locale === storedValue) ?? DEFAULT_LOCALE
  )
}
