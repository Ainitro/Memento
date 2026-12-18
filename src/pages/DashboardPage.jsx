import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { SECTIONS } from '../utils/sections'
import PageHeader from '../components/PageHeader'

export default function DashboardPage() {
  const { user } = useAuth()
  const name = user.user_metadata?.display_name

  return (
    <>
      <PageHeader
        title={name ? `Hello, ${name}` : 'Hello'}
        description="Where would you like to spend some time today?"
      />

      <ul className="grid gap-4 md:grid-cols-3">
        {SECTIONS.map((section) => (
          <li key={section.key}>
            <Link
              to={`/section/${section.key}`}
              className={`block h-full rounded-xl border-l-4 p-6 ${section.classes.soft} ${section.classes.border}`}
            >
              <h2 className="font-display text-2xl">{section.label}</h2>
              <p className="mt-2 text-ink-soft">{section.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
