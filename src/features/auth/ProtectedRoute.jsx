import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import LoadingState from '../../components/LoadingState'

// Wrap routes that need a signed-in user. Visitors are sent to /login.
// NOTE: this only hides pages. The real protection is Row Level Security in the database.
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingState label="Checking your session…" fullScreen />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}
