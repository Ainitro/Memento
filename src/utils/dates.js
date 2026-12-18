// "taken_at" is a plain date column ("2019-03-24"). Passing that string straight to
// new Date() treats it as UTC midnight, which can show the previous day in some
// time zones — so we build the Date from its parts instead.
function parseDateOnly(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(parseDateOnly(value))
}

// Groups memories (already sorted newest first) into month buckets:
// [{ key: '2019-03', label: 'March 2019', items: [...] }, ..., { key: 'undated', ... }]
export function groupMemoriesByMonth(memories) {
  const groups = []
  const byKey = new Map()

  for (const memory of memories) {
    const key = memory.taken_at ? memory.taken_at.slice(0, 7) : 'undated'
    if (!byKey.has(key)) {
      const label = memory.taken_at
        ? new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(
            parseDateOnly(memory.taken_at),
          )
        : 'No date yet'
      const group = { key, label, items: [] }
      byKey.set(key, group)
      groups.push(group)
    }
    byKey.get(key).items.push(memory)
  }

  return groups
}
