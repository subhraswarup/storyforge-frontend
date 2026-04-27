import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice.js'
import uiReducer from './uiSlice.js'
import projectReducer from './projectSlice.js'
import projectsReducer from './projectsSlice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    project: projectReducer,
    projects: projectsReducer,
  },
})
