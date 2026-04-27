import { createSlice } from '@reduxjs/toolkit'

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    setProjects(state, action) {
      state.list = action.payload
      state.loading = false
    },
    setLoading(state, action) { state.loading = action.payload },
    setError(state, action) {
      state.error = action.payload
      state.loading = false
    },
    addProject(state, action) {
      state.list.unshift(action.payload)
    },
    updateProject(state, action) {
      const idx = state.list.findIndex(p => p.id === action.payload.id)
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...action.payload }
    },
    removeProject(state, action) {
      state.list = state.list.filter(p => p.id !== action.payload)
    },
  },
})

export const { setProjects, setLoading, setError, addProject, updateProject, removeProject } = projectsSlice.actions
export default projectsSlice.reducer
