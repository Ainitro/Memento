import { Link } from 'react-router-dom'

// TEMPORARY wordmark (plain text). Ben: swap for the real logo when it's approved.
export default function Wordmark({ className = '' }) {
  return (
    <Link to="/" className={`font-display text-2xl tracking-tight ${className}`}>
      Memento
    </Link>
  )
}
