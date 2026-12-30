import { configureStore } from '@reduxjs/toolkit'
import { shipmentsApi } from '../api/shipmentsApi.ts'

// A function instead of a shared store, so that every test gets its own cache.
export function createAppStore() {
  return configureStore({
    reducer: { [shipmentsApi.reducerPath]: shipmentsApi.reducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(shipmentsApi.middleware),
  })
}
