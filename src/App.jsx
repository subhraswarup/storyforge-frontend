import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { setUser, clearUser } from './store/authSlice.js'
import { onAuthStateChange } from './services/authService.js'
import Navbar from './components/layout/Navbar.jsx'
import AuthGuard from './components/layout/AuthGuard.jsx'
import LoginModal from './components/auth/LoginModal.jsx'
import SignupModal from './components/auth/SignupModal.jsx'
import PageLoader from './components/ui/PageLoader.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  const dispatch = useDispatch()
  const authLoading = useSelector(s => s.auth.loading)
  const showLogin = useSelector(s => s.ui.showLoginModal)
  const showSignup = useSelector(s => s.ui.showSignupModal)
  const theme = useSelector(s => s.ui.theme)
  const user = useSelector(s => s.auth.user)

  // Auth state listener
  useEffect(() => {
    const { data: { subscription } } = onAuthStateChange((session) => {
      if (session) {
        dispatch(setUser({ user: session.user, session }))
      } else {
        dispatch(clearUser())
      }
    })
    return () => subscription.unsubscribe()
  }, [dispatch])

  if (authLoading) return <PageLoader />

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen" style={{ background: 'rgb(var(--color-bg))' }}>
        <Navbar />

        <Routes>
          <Route path="/" element={user ? (
            <AuthGuard><Dashboard /></AuthGuard>
          ) : <Home />} />
          <Route path="/dashboard" element={<AuthGuard><Dashboard /></AuthGuard>} />
          <Route path="*" element={
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-2">404</h1>
                <p className="text-muted">Page not found.</p>
              </div>
            </div>
          } />
        </Routes>

        {/* Modals */}
        {showLogin && <LoginModal />}
        {showSignup && <SignupModal />}

        {/* Toast */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: `rgb(var(--color-s2))`,
              color: `rgb(var(--color-tx2))`,
              border: `1px solid rgb(var(--color-bd))`,
              borderRadius: '10px',
              fontSize: '13px',
              boxShadow: 'var(--shadow-md)',
            },
          }}
        />
      </div>
    </BrowserRouter>
  )
}
