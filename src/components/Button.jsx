const VARIANTS = {
  primary: 'bg-ink text-paper hover:bg-ink/90',
  secondary: 'border border-line bg-card text-ink hover:bg-paper-deep',
  quiet: 'text-ink-soft hover:bg-paper-deep hover:text-ink',
}

export default function Button({ variant = 'primary', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
