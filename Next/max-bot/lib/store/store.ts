import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import scheduleSlice from './slices/scheduleSlice'
// import adminSlice from './slices/adminSlice' // временно закомментировать
import { RootState } from '@/types'

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authSlice,
      schedule: scheduleSlice,
      // admin: adminSlice, // временно закомментировать
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST'],
        },
      }),
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export const store = makeStore()