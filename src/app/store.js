import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/model/authSlice'
import servicesReducer from '../features/catalog/model/servicesSlice'
import barbersReducer from '../features/catalog/model/barbersSlice'
import schedulesReducer from '../features/schedules/model/schedulesSlice'
import barberDefaultsReducer from '../features/schedules/model/barberDefaultsSlice'
import bookingsReducer from '../features/bookings/model/bookingsSlice'
import themeReducer from '../features/theme/model/themeSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    services: servicesReducer,
    barbers: barbersReducer,
    schedules: schedulesReducer,
    barberDefaults: barberDefaultsReducer,
    bookings: bookingsReducer
  }
})
