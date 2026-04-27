import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { X, Loader2, LogIn } from 'lucide-react'
import { signIn, signInWithGoogle } from '../../services/authService.js'
import { setShowLoginModal, setShowSignupModal } from '../../store/uiSlice.js'

export default function LoginModal() {
  const dispatch = useDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function close() { dispatch(setShowLoginModal(false)) }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await signIn(email, password)
      close()
    } catch (err) {
      setError(err.message || 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogle() {
    setLoading(true); setError('')
    try { await signInWithGoogle() }
    catch (err) { setError(err.message || 'Google sign in failed'); setLoading(false) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)' }}
      onClick={e => e.target === e.currentTarget && close()}>
      <div className="card w-full max-w-md p-6 flex flex-col gap-5 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold" style={{ color: 'rgb(var(--color-tx2))' }}>Welcome back</h2>
            <p className="text-sm text-muted">Sign in to your StoryForge account</p>
          </div>
          <button onClick={close} className="btn-icon"><X size={16} /></button>
        </div>

        {/* Google OAuth */}
        <button onClick={handleGoogle} disabled={loading} className="btn-ghost w-full justify-center gap-3">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: 'rgb(var(--color-bd))' }} />
          <span className="text-xs text-faint">or</span>
          <div className="flex-1 h-px" style={{ background: 'rgb(var(--color-bd))' }} />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/25 rounded-lg px-3 py-2">{error}</p>
          )}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="input-base" placeholder="you@example.com" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="input-base" placeholder="••••••••" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary justify-center mt-1">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          No account?{' '}
          <button onClick={() => { close(); dispatch(setShowSignupModal(true)) }}
            className="font-medium" style={{ color: 'rgb(var(--color-acc))' }}>
            Sign up free
          </button>
        </p>
      </div>
    </div>
  )
}
