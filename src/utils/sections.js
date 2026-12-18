// The three top-level sections of Memento.
// The `key` values must match the CHECK constraint on categories.section in SQL.
//
// Colors use the TEMPORARY tokens in src/styles/theme.css. Tailwind needs full class
// names written out (it can't build "bg-" + name), which is why every class is spelled out here.

export const SECTIONS = [
  {
    key: 'family',
    label: 'Family',
    blurb: 'The people who raised you, and the gatherings that kept you together.',
    emptyHint: 'Start with a person or an occasion.',
    examples: ['Mama', 'Papa', 'Nanay', 'Tita', 'Ates', 'Kuya', 'Family gatherings'],
    classes: {
      soft: 'bg-family-soft',
      text: 'text-family',
      border: 'border-family',
      dot: 'bg-family',
    },
  },
  {
    key: 'friends',
    label: 'Friends',
    blurb: 'The friend circles that shaped each stage of your life.',
    emptyHint: 'Start with a friend group.',
    examples: ['Childhood Friends', 'OG Friends', 'SHS Friends', 'College Friends', 'Work Friends'],
    classes: {
      soft: 'bg-friends-soft',
      text: 'text-friends',
      border: 'border-friends',
      dot: 'bg-friends',
    },
  },
  {
    key: 'me',
    label: 'Me',
    blurb: 'Your own timeline, one chapter at a time.',
    emptyHint: 'Start with a chapter of your life.',
    examples: ['Childhood', 'Elementary', 'Junior High', 'Senior High', 'College', 'Adult Life', 'Present'],
    classes: {
      soft: 'bg-me-soft',
      text: 'text-me',
      border: 'border-me',
      dot: 'bg-me',
    },
  },
]

export function getSection(key) {
  return SECTIONS.find((section) => section.key === key) ?? null
}
