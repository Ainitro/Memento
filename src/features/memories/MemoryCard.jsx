import { formatDate } from '../../utils/dates'

// One photo "print": white border, photo, then caption and date underneath.
export default function MemoryCard({ memory }) {
  const alt = memory.caption || 'Untitled memory'

  return (
    <figure className="rounded-sm bg-card p-2 pb-3 shadow-sm ring-1 ring-line">
      {memory.url ? (
        <img
          src={memory.url}
          alt={alt}
          loading="lazy"
          className="aspect-square w-full bg-paper-deep object-cover"
        />
      ) : (
        <div className="flex aspect-square w-full items-center justify-center bg-paper-deep p-3 text-center text-sm text-ink-soft">
          This photo can't be loaded right now.
        </div>
      )}
      <figcaption className="mt-2 px-1">
        {memory.caption && <p className="font-display italic leading-snug">{memory.caption}</p>}
        {memory.taken_at && <p className="text-sm text-ink-soft">{formatDate(memory.taken_at)}</p>}
      </figcaption>
    </figure>
  )
}
