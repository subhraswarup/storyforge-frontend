import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme, setShowLoginModal, setShowSignupModal } from '../../store/uiSlice.js'
import { clearCurrentProject } from '../../store/projectSlice.js'
import { Sun, Moon, Sparkles, Plus } from 'lucide-react'
import UserMenu from '../auth/UserMenu.jsx'

export default function Navbar() {
  const dispatch = useDispatch()
  const theme = useSelector(s => s.ui.theme)
  const user = useSelector(s => s.auth.user)
  const authLoading = useSelector(s => s.auth.loading)

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <button onClick={() => dispatch(clearCurrentProject())}
          className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgb(var(--color-acc)), rgb(var(--color-acc2)))' }}>
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-bold text-base hidden sm:block"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'rgb(var(--color-tx2))' }}>
            Story<span className="gradient-text">Forge</span>
          </span>
        </button>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button onClick={() => dispatch(toggleTheme())} className="btn-icon" title="Toggle theme">
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {!authLoading && (
            user ? (
              <>
                <button onClick={() => dispatch(clearCurrentProject())}
                  className="btn-primary hidden sm:inline-flex">
                  <Plus size={15} />
                  New Story
                </button>
                <UserMenu />
              </>
            ) : (
              <>
                <button onClick={() => dispatch(setShowLoginModal(true))} className="btn-ghost">
                  Sign in
                </button>
                <button onClick={() => dispatch(setShowSignupModal(true))} className="btn-primary">
                  Get started
                </button>
              </>
            )
          )}
        </div>
      </div>
    </header>
  )
}
