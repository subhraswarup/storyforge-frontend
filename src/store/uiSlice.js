import { createSlice } from '@reduxjs/toolkit'

const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
const prefersDark = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
const initialTheme = saved || (prefersDark ? 'dark' : 'light')

if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('dark', initialTheme === 'dark')
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: initialTheme,
    showLoginModal: false,
    showSignupModal: false,
    activeTab: 'narration', // 'narration' | 'scenes'
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', state.theme === 'dark')
      localStorage.setItem('theme', state.theme)
    },
    setShowLoginModal(state, action) { state.showLoginModal = action.payload },
    setShowSignupModal(state, action) { state.showSignupModal = action.payload },
    setActiveTab(state, action) { state.activeTab = action.payload },
  },
})

export const { toggleTheme, setShowLoginModal, setShowSignupModal, setActiveTab } = uiSlice.actions
export default uiSlice.reducer
