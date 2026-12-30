import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
// Outside src/mock-api, only this file (and tests) may import from it: a real
// backend only changes this file.
import { fetchShipments } from '../mock-api/fetchShipments.ts'
import type { ShipmentPage, ShipmentQuery } from '../shipments/shipmentQuery.ts'

export interface ApiError {
  message: string
}

export const shipmentsApi = createApi({
  reducerPath: 'shipmentsApi',
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (build) => ({
    getShipments: build.query<ShipmentPage, ShipmentQuery>({
      queryFn: async (query) => {
        try {
          return { data: await fetchShipments(query) }
        } catch (error) {
          // Redux state must be serializable, so the Error object is not kept.
          const message = error instanceof Error ? error.message : String(error)
          return { error: { message } }
        }
      },
    }),
  }),
})

export const { useGetShipmentsQuery } = shipmentsApi
