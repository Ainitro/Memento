export default function PageHeader({ title, description, action }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-1 max-w-xl text-ink-soft">{description}</p>}
      </div>
      {action}
    </header>
  )
}
