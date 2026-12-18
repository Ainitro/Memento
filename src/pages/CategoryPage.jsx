import { Link, useParams } from 'react-router-dom'
import { useCategory } from '../hooks/useCategory'
import { useCategoryMemories } from '../hooks/useCategoryMemories'
import { getSection } from '../utils/sections'
import MemoryGallery from '../features/memories/MemoryGallery'
import PageHeader from '../components/PageHeader'
import LoadingState from '../components/LoadingState'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'

export default function CategoryPage() {
  const { categoryId } = useParams()
  const { category, loading, error } = useCategory(categoryId)

  if (loading) return <LoadingState label="Opening category…" />
  if (error) return <ErrorMessage error={error} />
  if (!category) {
    return (
      <EmptyState
        title="Category not found"
        description="It may have been removed, or it isn't part of your archive."
        action={<Link to="/" className="font-medium underline">Back to home</Link>}
      />
    )
  }

  // key= resets the gallery state if you move between categories.
  return <CategoryContent key={category.id} category={category} />
}

function CategoryContent({ category }) {
  const section = getSection(category.section)
  const { memories, loading, error } = useCategoryMemories(category.id)

  return (
    <>
      <Link to={`/section/${section.key}`} className={`text-sm font-medium ${section.classes.text}`}>
        Back to {section.label}
      </Link>
      <div className="mt-2" />
      <PageHeader
        title={category.name}
        action={
          <Link
            to={`/upload?category=${category.id}`}
            className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-sm font-medium text-paper"
          >
            Add photo
          </Link>
        }
      />

      {loading && <LoadingState label="Loading memories…" />}
      <ErrorMessage error={error} />
      {memories && memories.length === 0 && (
        <EmptyState
          title="No memories here yet"
          description={`Add the first photo to ${category.name}. You can put the same photo in other categories too.`}
        />
      )}
      {memories && memories.length > 0 && <MemoryGallery memories={memories} />}
    </>
  )
}
