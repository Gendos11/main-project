import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'barberbook_theme'

const loadTheme = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored || 'light'
  } catch (error) {
    return 'light'
  }
}

const saveTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch (error) {
    // Ignore storage write errors in demo mode.
  }
}

const initialState = {
  current: loadTheme()
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme(state, action) {
      state.current = action.payload
      saveTheme(state.current)
    },
    toggleTheme(state) {
      state.current = state.current === 'dark' ? 'light' : 'dark'
      saveTheme(state.current)
    }
  }
})

export const { setTheme, toggleTheme } = themeSlice.actions

export default themeSlice.reducer
