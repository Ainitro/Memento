import { createContext } from 'react'

// Holds { user, loading }. Read it with the useAuth() hook (src/hooks/useAuth.js).
export const AuthContext = createContext(null)
