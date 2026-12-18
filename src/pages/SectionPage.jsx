import { useParams } from 'react-router-dom'
import { getSection } from '../utils/sections'
import { useCategories } from '../hooks/useCategories'
import CategoryForm from '../features/categories/CategoryForm'
import CategoryList from '../features/categories/CategoryList'
import PageHeader from '../components/PageHeader'
import LoadingState from '../components/LoadingState'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import NotFoundPage from './NotFoundPage'

// Shared by /section/family, /section/friends, and /section/me.
export default function SectionPage() {
  const { sectionKey } = useParams()
  const section = getSection(sectionKey)

  // Hooks can't be skipped, so the real content lives in a child component below.
  if (!section) return <NotFoundPage />
  return <SectionContent key={section.key} section={section} />
}

function SectionContent({ section }) {
  const { categories, loading, error, reload } = useCategories(section.key)

  return (
    <>
      <PageHeader title={section.label} description={section.blurb} />

      <div className="space-y-6">
        <CategoryForm section={section} onCreated={reload} />

        {loading && <LoadingState label={`Loading ${section.label}…`} />}
        <ErrorMessage error={error} />
        {categories && categories.length === 0 && (
          <EmptyState
            title={`Nothing in ${section.label} yet`}
            description={`${section.emptyHint} Pick one of the suggestions above or type your own.`}
          />
        )}
        {categories && categories.length > 0 && (
          <CategoryList categories={categories} section={section} />
        )}
      </div>
    </>
  )
}
