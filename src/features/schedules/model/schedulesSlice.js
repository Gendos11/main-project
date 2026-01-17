import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as schedulesApi from '../api/schedulesApi'

const initialState = {
  items: {},
  status: 'idle',
  error: null
}

export const fetchScheduleForDate = createAsyncThunk(
  'schedules/fetchScheduleForDate',
  async (payload, thunkAPI) => {
    try {
      const response = await schedulesApi.fetchScheduleForDate(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const updateScheduleForDate = createAsyncThunk(
  'schedules/updateScheduleForDate',
  async (payload, thunkAPI) => {
    try {
      const response = await schedulesApi.updateScheduleForDate(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

const schedulesSlice = createSlice({
  name: 'schedules',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchScheduleForDate.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchScheduleForDate.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items[action.payload.date] = action.payload
      })
      .addCase(fetchScheduleForDate.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load schedule'
      })
      .addCase(updateScheduleForDate.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateScheduleForDate.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items[action.payload.date] = action.payload
      })
      .addCase(updateScheduleForDate.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to update schedule'
      })
  }
})

export default schedulesSlice.reducer
