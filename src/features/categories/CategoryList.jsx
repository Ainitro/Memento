import { Link } from 'react-router-dom'

// A grid of links to category pages. Pure display — no data fetching here.
export default function CategoryList({ categories, section }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {categories.map((category) => (
        <li key={category.id}>
          <Link
            to={`/category/${category.id}`}
            className={`flex h-28 flex-col justify-end rounded-xl border-l-4 p-4 ${section.classes.soft} ${section.classes.border}`}
          >
            <span className="font-display text-lg leading-snug">{category.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
