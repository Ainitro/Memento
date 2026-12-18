import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useCategories } from '../../hooks/useCategories'
import { SECTIONS } from '../../utils/sections'
import { PHOTO_ACCEPT_ATTRIBUTE, validatePhoto } from '../../utils/files'
import { uploadMemory } from './uploadMemory'
import Button from '../../components/Button'
import TextField from '../../components/TextField'
import ErrorMessage from '../../components/ErrorMessage'
import LoadingState from '../../components/LoadingState'
import EmptyState from '../../components/EmptyState'

// `initialCategoryId` pre-ticks one category (used when you click "Add photo" inside a category).
export default function UploadForm({ initialCategoryId }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { categories, loading, error: loadError } = useCategories()

  const [file, setFile] = useState(null)
  const [caption, setCaption] = useState('')
  const [takenAt, setTakenAt] = useState('')
  const [selectedIds, setSelectedIds] = useState(() =>
    initialCategoryId ? [initialCategoryId] : [],
  )
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  // Local preview of the chosen file (never uploaded until you press Save).
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleFileChange(event) {
    const chosen = event.target.files?.[0] ?? null
    const problem = chosen ? validatePhoto(chosen) : null
    if (problem) {
      setError(problem)
      setFile(null)
      event.target.value = ''
      return
    }
    setError(null)
    setFile(chosen)
  }

  function toggleCategory(categoryId) {
    setSelectedIds((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId],
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await uploadMemory({
        userId: user.id,
        file,
        caption,
        takenAt,
        categoryIds: selectedIds,
      })
      // Go to the first chosen category so the new photo is visible right away.
      navigate(`/category/${selectedIds[0]}`)
    } catch (err) {
      setError(err)
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingState label="Loading your categories…" />
  if (loadError) return <ErrorMessage error={loadError} />

  if (categories.length === 0) {
    return (
      <EmptyState
        title="Create a category first"
        description="Every photo lives in at least one category, like Mama, College Friends, or Senior High."
        action={
          <Link
            to="/section/family"
            className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-sm font-medium text-paper"
          >
            Go to your sections
          </Link>
        }
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div>
        <label htmlFor="photo" className="mb-1 block text-sm font-medium">
          Photo
        </label>
        <input
          id="photo"
          type="file"
          accept={PHOTO_ACCEPT_ATTRIBUTE}
          onChange={handleFileChange}
          required
          className="block w-full text-sm file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-paper-deep file:px-4 file:text-sm file:font-medium"
        />
        <p className="mt-1 text-sm text-ink-soft">JPG, PNG, WebP, or GIF. Up to 10 MB.</p>
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview of the chosen photo"
            className="mt-3 max-h-64 rounded-sm bg-card p-2 ring-1 ring-line"
          />
        )}
      </div>

      <TextField
        label="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        maxLength={500}
        placeholder="What was happening?"
      />

      <TextField
        label="Date taken"
        type="date"
        value={takenAt}
        onChange={(e) => setTakenAt(e.target.value)}
        hint="Optional. Photos with a date are arranged by month."
      />

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Put this memory in</legend>
        <div className="space-y-4">
          {SECTIONS.map((section) => {
            const inSection = categories.filter((category) => category.section === section.key)
            if (inSection.length === 0) return null
            return (
              <div key={section.key}>
                <p className={`mb-1 text-sm font-medium ${section.classes.text}`}>{section.label}</p>
                <div className="flex flex-wrap gap-2">
                  {inSection.map((category) => (
                    <label
                      key={category.id}
                      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-card px-3 has-[:checked]:border-ink has-[:checked]:bg-paper-deep"
                    >
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(category.id)}
                        onChange={() => toggleCategory(category.id)}
                      />
                      {category.name}
                    </label>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          Pick as many as you like. The photo is stored once and shown in each.
        </p>
      </fieldset>

      <ErrorMessage error={error} />

      <Button type="submit" disabled={submitting || !file || selectedIds.length === 0}>
        {submitting ? 'Saving your memory…' : 'Save memory'}
      </Button>
    </form>
  )
}
