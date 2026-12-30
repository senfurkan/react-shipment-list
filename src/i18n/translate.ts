import { en } from './en.ts'
import type { Locale } from './locale.ts'
import { tr, type Dictionary, type TranslationKey } from './tr.ts'

const dictionaries: Record<Locale, Dictionary> = { tr, en }

export function translate(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale][key]
}
