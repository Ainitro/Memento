import AuthForm from '../features/auth/AuthForm'

export default function LoginPage() {
  return (
    <>
      <h2 className="mb-4 font-display text-2xl">Welcome back</h2>
      <AuthForm mode="login" />
    </>
  )
}
