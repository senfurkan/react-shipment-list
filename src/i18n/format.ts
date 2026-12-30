import type { Locale } from './locale.ts'

export const INTL_LOCALES: Record<Locale, string> = {
  tr: 'tr-TR',
  en: 'en-GB',
}

// Creating an Intl formatter is expensive compared with using it, so there is
// one per language and not one per table cell.
function oncePerLocale<Formatter>(
  create: (intlLocale: string) => Formatter,
): (locale: Locale) => Formatter {
  const cache = new Map<Locale, Formatter>()

  return (locale) => {
    let formatter = cache.get(locale)
    if (formatter === undefined) {
      formatter = create(INTL_LOCALES[locale])
      cache.set(locale, formatter)
    }
    return formatter
  }
}

const numberFormat = oncePerLocale(
  (intlLocale) => new Intl.NumberFormat(intlLocale),
)

const weightFormat = oncePerLocale(
  (intlLocale) =>
    new Intl.NumberFormat(intlLocale, {
      style: 'unit',
      unit: 'kilogram',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
)

const dateTimeFormat = oncePerLocale(
  (intlLocale) =>
    new Intl.DateTimeFormat(intlLocale, {
      dateStyle: 'medium',
      timeStyle: 'short',
      // Fixed, not the visitor's zone: the shipments are in Turkey, so every
      // visitor must see the same time.
      timeZone: 'Europe/Istanbul',
    }),
)

export function formatNumber(locale: Locale, value: number): string {
  return numberFormat(locale).format(value)
}

export function formatWeight(locale: Locale, kg: number): string {
  return weightFormat(locale).format(kg)
}

export function formatDateTime(locale: Locale, isoDate: string): string {
  return dateTimeFormat(locale).format(new Date(isoDate))
}
