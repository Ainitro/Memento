import { groupMemoriesByMonth } from '../../utils/dates'
import MemoryCard from './MemoryCard'

// Photos grouped under month headings, newest month first.
export default function MemoryGallery({ memories }) {
  const groups = groupMemoriesByMonth(memories)

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.key} aria-labelledby={`month-${group.key}`}>
          <h2 id={`month-${group.key}`} className="mb-3 font-display text-xl">
            {group.label}
          </h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {group.items.map((memory) => (
              <li key={memory.id}>
                <MemoryCard memory={memory} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
