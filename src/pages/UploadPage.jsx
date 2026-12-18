import { useSearchParams } from 'react-router-dom'
import UploadForm from '../features/memories/UploadForm'
import PageHeader from '../components/PageHeader'

export default function UploadPage() {
  const [searchParams] = useSearchParams()
  const categoryId = searchParams.get('category') ?? undefined

  return (
    <>
      <PageHeader title="Add a memory" description="Photos are saved privately. Only you can see them." />
      <UploadForm initialCategoryId={categoryId} />
    </>
  )
}
