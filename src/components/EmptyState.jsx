// A friendly "nothing here yet" box. `action` is optional (usually a <Button> or <Link>).
export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-card/60 px-6 py-10 text-center">
      <h2 className="font-display text-xl">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-ink-soft">{description}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
