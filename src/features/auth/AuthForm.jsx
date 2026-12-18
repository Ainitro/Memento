import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn, signUp } from '../../services/authService'
import Button from '../../components/Button'
import TextField from '../../components/TextField'
import ErrorMessage from '../../components/ErrorMessage'

// One form for both screens. mode = 'login' | 'register'.
export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    setNotice(null)

    try {
      if (isRegister) {
        const result = await signUp({ email, password, displayName })
        if (result.needsEmailConfirmation) {
          setNotice('Almost there. Check your email and open the confirmation link, then log in.')
        } else {
          navigate('/', { replace: true })
        }
      } else {
        await signIn({ email, password })
        navigate('/', { replace: true })
      }
    } catch (err) {
      setError(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isRegister && (
        <TextField
          label="Your name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          autoComplete="name"
          required
        />
      )}
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        required
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete={isRegister ? 'new-password' : 'current-password'}
        minLength={isRegister ? 8 : undefined}
        hint={isRegister ? 'At least 8 characters.' : undefined}
        required
      />

      <ErrorMessage error={error} />
      {notice && (
        <p role="status" className="rounded-lg bg-me-soft px-3 py-2 text-sm text-me">
          {notice}
        </p>
      )}

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? 'Please wait…' : isRegister ? 'Create my archive' : 'Log in'}
      </Button>

      <p className="text-center text-sm text-ink-soft">
        {isRegister ? (
          <>
            Already have an archive?{' '}
            <Link to="/login" className="font-medium text-ink underline">
              Log in
            </Link>
          </>
        ) : (
          <>
            New to Memento?{' '}
            <Link to="/register" className="font-medium text-ink underline">
              Create an archive
            </Link>
          </>
        )}
      </p>
    </form>
  )
}
