import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { formatDate, getToday, startOfWeek } from '../../../shared/utils/date'
import * as bookingsApi from '../api/bookingsApi'

const initialState = {
  myBookings: [],
  barberBookings: [],
  availableSlots: [],
  weekAvailability: {},
  status: 'idle',
  error: null,
  selectedServiceId: '',
  selectedBarberId: '',
  selectedDate: getToday(),
  selectedWeekStart: formatDate(startOfWeek(new Date())),
  selectedSlot: ''
}

export const fetchMyBookings = createAsyncThunk(
  'bookings/fetchMyBookings',
  async (clientId, thunkAPI) => {
    try {
      const response = await bookingsApi.fetchMyBookings(clientId)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const createBooking = createAsyncThunk(
  'bookings/createBooking',
  async (payload, thunkAPI) => {
    try {
      const response = await bookingsApi.createBooking(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const cancelMyBooking = createAsyncThunk(
  'bookings/cancelMyBooking',
  async (bookingId, thunkAPI) => {
    try {
      const response = await bookingsApi.cancelMyBooking(bookingId)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const fetchBarberBookings = createAsyncThunk(
  'bookings/fetchBarberBookings',
  async ({ barberId, weekStart }, thunkAPI) => {
    try {
      const response = await bookingsApi.fetchBarberBookings(barberId, weekStart)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const updateBookingStatus = createAsyncThunk(
  'bookings/updateBookingStatus',
  async ({ bookingId, status }, thunkAPI) => {
    try {
      const response = await bookingsApi.updateBookingStatus(bookingId, status)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const fetchAvailableSlots = createAsyncThunk(
  'bookings/fetchAvailableSlots',
  async (payload, thunkAPI) => {
    try {
      const response = await bookingsApi.fetchAvailableSlots(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const fetchWeekAvailability = createAsyncThunk(
  'bookings/fetchWeekAvailability',
  async (payload, thunkAPI) => {
    try {
      const response = await bookingsApi.fetchWeekAvailability(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setSelectedServiceId(state, action) {
      state.selectedServiceId = action.payload
      state.selectedBarberId = ''
      state.selectedSlot = ''
      state.availableSlots = []
      state.weekAvailability = {}
    },
    setSelectedBarberId(state, action) {
      state.selectedBarberId = action.payload
      state.selectedSlot = ''
      state.availableSlots = []
      state.weekAvailability = {}
    },
    setSelectedDate(state, action) {
      state.selectedDate = action.payload
      state.selectedSlot = ''
      state.availableSlots = []
    },
    setSelectedSlot(state, action) {
      state.selectedSlot = action.payload
    },
    setSelectedWeekStart(state, action) {
      state.selectedWeekStart = action.payload
    },
    clearBookingState(state) {
      state.availableSlots = []
      state.weekAvailability = {}
      state.selectedSlot = ''
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyBookings.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchMyBookings.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.myBookings = action.payload
      })
      .addCase(fetchMyBookings.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load bookings'
      })
      .addCase(createBooking.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.myBookings = [action.payload, ...state.myBookings]
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to create booking'
      })
      .addCase(cancelMyBooking.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(cancelMyBooking.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.myBookings = state.myBookings.map((booking) =>
          booking.id === action.payload.id
            ? { ...booking, status: 'cancelled' }
            : booking
        )
      })
      .addCase(cancelMyBooking.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to cancel booking'
      })
      .addCase(fetchBarberBookings.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchBarberBookings.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.barberBookings = action.payload
      })
      .addCase(fetchBarberBookings.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load barber bookings'
      })
      .addCase(updateBookingStatus.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.barberBookings = state.barberBookings.map((booking) =>
          booking.id === action.payload.id ? action.payload : booking
        )
      })
      .addCase(updateBookingStatus.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to update booking status'
      })
      .addCase(fetchAvailableSlots.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchAvailableSlots.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.availableSlots = action.payload
      })
      .addCase(fetchAvailableSlots.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load slots'
      })
      .addCase(fetchWeekAvailability.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchWeekAvailability.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.weekAvailability = action.payload
      })
      .addCase(fetchWeekAvailability.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load week availability'
      })
  }
})

export const {
  setSelectedServiceId,
  setSelectedBarberId,
  setSelectedDate,
  setSelectedSlot,
  setSelectedWeekStart,
  clearBookingState
} = bookingsSlice.actions

export default bookingsSlice.reducer
