import { SECTIONS } from '../utils/sections'

// Main navigation: the three sections + the upload page.
export const NAV_ITEMS = [
  ...SECTIONS.map((section) => ({
    to: `/section/${section.key}`,
    label: section.label,
  })),
  { to: '/upload', label: 'Add photo' },
]
