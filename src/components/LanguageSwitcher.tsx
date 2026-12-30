import { SUPPORTED_LOCALES, type Locale } from '../i18n/locale.ts'
import { useI18n } from '../i18n/useI18n.ts'

// Language names are not translated: each one is shown in its own language.
const LANGUAGES: Record<Locale, { code: string; name: string }> = {
  tr: { code: 'TR', name: 'Türkçe' },
  en: { code: 'EN', name: 'English' },
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t('languageSwitcher.label')}
      className="flex shrink-0 gap-1"
    >
      {SUPPORTED_LOCALES.map((option) => {
        const { code, name } = LANGUAGES[option]
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-label={`${code} – ${name}`}
            aria-pressed={option === locale}
            onClick={() => {
              setLocale(option)
            }}
            className="focus-ring color-transition h-10 min-w-11 rounded-md border border-transparent px-3 text-sm font-medium text-ink-muted hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent-subtle aria-pressed:font-semibold aria-pressed:text-accent"
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
