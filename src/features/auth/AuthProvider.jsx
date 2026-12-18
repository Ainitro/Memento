import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { getSession, onAuthChange } from '../../services/authService'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    // 1) Check if the user already has a saved session (e.g. after a page refresh).
    getSession()
      .then((current) => {
        if (active) setSession(current)
      })
      .catch((err) => {
        if (active) setError(err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    // 2) Keep in sync when the user logs in or out.
    const unsubscribe = onAuthChange((next) => {
      if (active) setSession(next)
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const value = { user: session?.user ?? null, loading, error }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
