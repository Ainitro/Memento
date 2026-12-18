import { useId } from 'react'

// A label + input (or textarea) pair. Extra props go straight to the input.
export default function TextField({ label, hint, multiline = false, className = '', ...props }) {
  const id = useId()
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <Control
        id={id}
        className="w-full rounded-lg border border-line bg-card px-3 py-2.5 text-base text-ink placeholder:text-ink-soft/70"
        rows={multiline ? 3 : undefined}
        {...props}
      />
      {hint && <p className="mt-1 text-sm text-ink-soft">{hint}</p>}
    </div>
  )
}
