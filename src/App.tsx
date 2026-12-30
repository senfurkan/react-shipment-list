import { LanguageSwitcher } from './components/LanguageSwitcher.tsx'
import { ShipmentList } from './components/ShipmentList.tsx'
import { useI18n } from './i18n/useI18n.ts'

export function App() {
  const { t } = useI18n()

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight">
            {t('app.title')}
          </h1>
          <p className="mt-1 text-ink-muted">{t('app.description')}</p>
        </div>
        <LanguageSwitcher />
      </div>
      <ShipmentList />
    </main>
  )
}
