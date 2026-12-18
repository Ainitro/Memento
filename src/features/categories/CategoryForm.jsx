import { useState } from 'react'
import { createCategory } from '../../services/categoryService'
import { useAuth } from '../../hooks/useAuth'
import Button from '../../components/Button'
import TextField from '../../components/TextField'
import ErrorMessage from '../../components/ErrorMessage'

// Create a category inside one section. Example names are tappable shortcuts.
export default function CategoryForm({ section, onCreated }) {
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await createCategory({ userId: user.id, section: section.key, name })
      setName('')
      onCreated()
    } catch (err) {
      setError(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-card p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <TextField
          className="flex-1"
          label={`Add to ${section.label}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={section.examples[0]}
          maxLength={80}
          required
        />
        <Button type="submit" disabled={submitting || !name.trim()}>
          {submitting ? 'Adding…' : 'Add category'}
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {section.examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setName(example)}
            className={`rounded-full px-3 py-1 text-sm ${section.classes.soft} ${section.classes.text}`}
          >
            {example}
          </button>
        ))}
      </div>

      <ErrorMessage error={error} className="mt-3" />
    </form>
  )
}
