import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  return (
    <EmptyState
      title="We couldn't find that page"
      description="The link may be mistyped or out of date."
      action={<Link to="/" className="font-medium underline">Back to home</Link>}
    />
  )
}
