import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchBarbers as fetchBarbersApi } from '../api/catalogApi'

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  searchQuery: '',
  serviceFilterId: ''
}

export const fetchBarbers = createAsyncThunk(
  'barbers/fetchBarbers',
  async (_, thunkAPI) => {
    try {
      const response = await fetchBarbersApi()
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

const barbersSlice = createSlice({
  name: 'barbers',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    setServiceFilterId(state, action) {
      state.serviceFilterId = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBarbers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchBarbers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchBarbers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load barbers'
      })
  }
})

export const { setSearchQuery, setServiceFilterId } = barbersSlice.actions

export default barbersSlice.reducer
