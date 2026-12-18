import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import AuthProvider from '../features/auth/AuthProvider'
import ProtectedRoute from '../features/auth/ProtectedRoute'
import PublicOnlyRoute from '../features/auth/PublicOnlyRoute'
import AppLayout from '../layouts/AppLayout'
import AuthLayout from '../layouts/AuthLayout'
import SetupNotice from '../components/SetupNotice'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import DashboardPage from '../pages/DashboardPage'
import SectionPage from '../pages/SectionPage'
import CategoryPage from '../pages/CategoryPage'
import UploadPage from '../pages/UploadPage'
import NotFoundPage from '../pages/NotFoundPage'

export default function App() {
  // No .env yet? Show setup steps instead of a broken app.
  if (!isSupabaseConfigured) return <SetupNotice />

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Logged-out pages */}
          <Route element={<PublicOnlyRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>
          </Route>

          {/* Signed-in pages */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="section/:sectionKey" element={<SectionPage />} />
              <Route path="category/:categoryId" element={<CategoryPage />} />
              <Route path="upload" element={<UploadPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
