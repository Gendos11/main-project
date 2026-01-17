import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as schedulesApi from '../api/schedulesApi'

const initialState = {
  items: [],
  status: 'idle',
  error: null
}

export const fetchBarberDefaults = createAsyncThunk(
  'barberDefaults/fetchBarberDefaults',
  async (barberId, thunkAPI) => {
    try {
      const response = await schedulesApi.fetchBarberDefaults(barberId)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const updateBarberDefaults = createAsyncThunk(
  'barberDefaults/updateBarberDefaults',
  async (payload, thunkAPI) => {
    try {
      const response = await schedulesApi.updateBarberDefaults(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

const barberDefaultsSlice = createSlice({
  name: 'barberDefaults',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBarberDefaults.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchBarberDefaults.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = [action.payload]
      })
      .addCase(fetchBarberDefaults.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load defaults'
      })
      .addCase(updateBarberDefaults.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateBarberDefaults.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = [action.payload]
      })
      .addCase(updateBarberDefaults.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to update defaults'
      })
  }
})

export default barberDefaultsSlice.reducer
