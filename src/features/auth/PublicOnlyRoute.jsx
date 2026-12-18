import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import LoadingState from '../../components/LoadingState'

// Login/register pages: signed-in users go straight to the dashboard.
export default function PublicOnlyRoute() {
  const { user, loading } = useAuth()

  if (loading) return <LoadingState label="Checking your session…" fullScreen />
  if (user) return <Navigate to="/" replace />
  return <Outlet />
}
