import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { signOut } from '../services/authService'
import { NAV_ITEMS } from './navItems'
import Wordmark from './Wordmark'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-paper-deep text-ink' : 'text-ink-soft hover:text-ink'
  }`

const tabClass = ({ isActive }) =>
  `flex min-h-14 flex-1 items-center justify-center text-sm font-medium ${
    isActive ? 'text-ink underline decoration-2 underline-offset-8' : 'text-ink-soft'
  }`

// The frame around every signed-in page: top bar on larger screens,
// a bottom tab bar on phones (easier to reach with a thumb).
export default function AppLayout() {
  const [signOutError, setSignOutError] = useState(null)

  async function handleSignOut() {
    setSignOutError(null)
    try {
      await signOut()
    } catch (error) {
      setSignOutError(error)
    }
  }

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <header className="border-b border-line bg-card/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Wordmark />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Button variant="quiet" onClick={handleSignOut}>
            Log out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <ErrorMessage error={signOutError} className="mb-4" />
        <Outlet />
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-10 flex border-t border-line bg-card md:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={tabClass}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
