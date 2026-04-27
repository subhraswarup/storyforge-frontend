import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setShowLoginModal } from '../../store/uiSlice.js'
import PageLoader from '../ui/PageLoader.jsx'

export default function AuthGuard({ children }) {
  const dispatch = useDispatch()
  const { user, loading } = useSelector(s => s.auth)

  useEffect(() => {
    if (!loading && !user) {
      dispatch(setShowLoginModal(true))
    }
  }, [loading, user, dispatch])

  if (loading) return <PageLoader />
  if (!user) return null
  return children
}
