import AuthForm from '../features/auth/AuthForm'

export default function RegisterPage() {
  return (
    <>
      <h2 className="mb-4 font-display text-2xl">Start your archive</h2>
      <AuthForm mode="register" />
    </>
  )
}
