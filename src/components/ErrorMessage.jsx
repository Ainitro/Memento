// Shows an Error (or string). Renders nothing when there is no error.
// We show the real message so problems are visible during development.
export default function ErrorMessage({ error, className = '' }) {
  if (!error) return null
  const message = typeof error === 'string' ? error : error.message || 'Something went wrong.'

  return (
    <p
      role="alert"
      className={`rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-sm text-danger ${className}`}
    >
      {message}
    </p>
  )
}
