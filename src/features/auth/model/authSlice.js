import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as authApi from '../api/authApi'

const initialState = {
  currentUser: null,
  status: 'idle',
  error: null
}

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, thunkAPI) => {
    try {
      const response = await authApi.fetchCurrentUser()
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const registerOrLoginClient = createAsyncThunk(
  'auth/registerOrLoginClient',
  async (payload, thunkAPI) => {
    try {
      const response = await authApi.registerOrLoginClient(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const loginBarberByEmail = createAsyncThunk(
  'auth/loginBarberByEmail',
  async (payload, thunkAPI) => {
    try {
      const response = await authApi.loginBarberByEmail(payload)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const logout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    const response = await authApi.logout()
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message)
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.currentUser = action.payload
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to load session'
      })
      .addCase(registerOrLoginClient.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerOrLoginClient.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.currentUser = action.payload
      })
      .addCase(registerOrLoginClient.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to authenticate client'
      })
      .addCase(loginBarberByEmail.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginBarberByEmail.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.currentUser = action.payload
      })
      .addCase(loginBarberByEmail.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Failed to authenticate barber'
      })
      .addCase(logout.fulfilled, (state) => {
        state.status = 'succeeded'
        state.currentUser = null
      })
  }
})

export default authSlice.reducer
