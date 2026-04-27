import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    session: null,
    loading: true,
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload?.user ?? null
      state.session = action.payload?.session ?? null
      state.loading = false
    },
    clearUser(state) {
      state.user = null
      state.session = null
      state.loading = false
    },
    setLoading(state, action) {
      state.loading = action.payload
    },
  },
})

export const { setUser, clearUser, setLoading } = authSlice.actions
export default authSlice.reducer
