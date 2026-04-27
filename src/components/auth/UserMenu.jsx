import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { LogOut, User, ChevronDown } from 'lucide-react'
import { signOut } from '../../services/authService.js'
import { clearUser } from '../../store/authSlice.js'

export default function UserMenu() {
  const dispatch = useDispatch()
  const user = useSelector(s => s.auth.user)
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handler(e) { if (!menuRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  async function handleSignOut() {
    await signOut()
    dispatch(clearUser())
    setOpen(false)
  }

  const display = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const avatar = user?.user_metadata?.avatar_url

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface2 transition-colors">
        {avatar
          ? <img src={avatar} className="w-7 h-7 rounded-full object-cover" alt={display} />
          : <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg, rgb(var(--color-acc)), rgb(var(--color-acc2)))' }}>
              {display[0].toUpperCase()}
            </div>
        }
        <span className="text-sm font-medium hidden sm:block" style={{ color: 'rgb(var(--color-tx2))' }}>
          {display}
        </span>
        <ChevronDown size={14} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 card p-1 z-50 animate-slide-up">
          <div className="px-3 py-2 border-b mb-1" style={{ borderColor: 'rgb(var(--color-bd))' }}>
            <p className="text-xs font-semibold" style={{ color: 'rgb(var(--color-tx2))' }}>{display}</p>
            <p className="text-xs text-muted truncate">{user?.email}</p>
          </div>
          <button onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-body hover:bg-surface2 transition-colors">
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
