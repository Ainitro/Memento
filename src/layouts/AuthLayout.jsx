import { Outlet } from 'react-router-dom'

// Centered card for the login and register pages.
export default function AuthLayout() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10">
      <h1 className="font-display text-5xl tracking-tight">Memento</h1>
      <p className="mb-8 mt-2 font-display text-xl italic text-ink-soft">
        Every memory deserves a place.
      </p>
      <div className="rounded-xl border border-line bg-card p-6">
        <Outlet />
      </div>
    </main>
  )
}
