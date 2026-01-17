import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchServices as fetchServicesApi } from '../api/catalogApi'

const initialState = {
  items: [],
  status: 'idle',
  error: null
}

export const fetchServices = createAsyncThunk(
  'services/fetchServices',
  async (_, thunkAPI) => {
    try {
      const response = await fetchServicesApi()
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load services'
      })
  }
})

export default servicesSlice.reducer
