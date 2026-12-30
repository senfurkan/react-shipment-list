import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Locale } from './locale.ts'
import { readStoredLocale, storeLocale } from './localeStorage.ts'
import { translate } from './translate.ts'
import { I18nContext, type I18nContextValue } from './useI18n.ts'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = translate(locale, 'app.title')
  }, [locale])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale: (nextLocale) => {
        setLocaleState(nextLocale)
        storeLocale(nextLocale)
      },
      t: (key) => translate(locale, key),
    }),
    [locale],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
