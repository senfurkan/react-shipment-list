import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { App } from './App.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import './index.css'
import { createAppStore } from './store/createAppStore.ts'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element with id "root" was not found in index.html')
}

const store = createAppStore()

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <I18nProvider>
        <App />
      </I18nProvider>
    </Provider>
  </StrictMode>,
)
