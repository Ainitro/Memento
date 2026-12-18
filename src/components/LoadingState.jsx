export default function LoadingState({ label = 'Loading…', fullScreen = false }) {
  return (
    <div
      role="status"
      className={`flex items-center justify-center gap-3 text-ink-soft ${
        fullScreen ? 'min-h-screen' : 'py-12'
      }`}
    >
      <span
        aria-hidden="true"
        className="size-5 animate-spin rounded-full border-2 border-line border-t-ink"
      />
      <span>{label}</span>
    </div>
  )
}
