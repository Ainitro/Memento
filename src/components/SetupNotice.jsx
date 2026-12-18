// Shown instead of the app when the .env file is missing or still has placeholder values.
export default function SetupNotice() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12">
      <h1 className="font-display text-3xl">Memento needs a Supabase project</h1>
      <p className="mt-3 text-ink-soft">
        The app can't reach a database yet, so nothing is saved or shown. This is expected on a
        fresh copy of the repository.
      </p>
      <ol className="mt-6 list-decimal space-y-2 pl-5">
        <li>
          Copy <code className="rounded bg-paper-deep px-1">.env.example</code> to{' '}
          <code className="rounded bg-paper-deep px-1">.env</code>.
        </li>
        <li>
          Fill in <code className="rounded bg-paper-deep px-1">VITE_SUPABASE_URL</code> and{' '}
          <code className="rounded bg-paper-deep px-1">VITE_SUPABASE_ANON_KEY</code> from your
          Supabase project (Project Settings → API).
        </li>
        <li>Run the SQL files in supabase/migrations, in order.</li>
        <li>Stop and restart npm run dev (Vite reads .env only at startup).</li>
      </ol>
      <p className="mt-6 text-sm text-ink-soft">
        Full steps are in README.md and supabase/README.md. Never use the service_role key here.
      </p>
    </main>
  )
}
