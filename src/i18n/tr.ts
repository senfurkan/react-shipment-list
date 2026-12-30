// Source dictionary: the translation key type is derived from this object.
export const tr = {
  'app.title': 'Kargo listesi',
  'app.description':
    'Kargo kayıtlarını tek bir ekranda arayın, filtreleyin ve sıralayın.',
  'languageSwitcher.label': 'Dil seçimi',
}

export type TranslationKey = keyof typeof tr
export type Dictionary = Record<TranslationKey, string>
