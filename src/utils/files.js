// Client-side checks for photo uploads.
// These give friendly, fast feedback — but they are NOT the real security.
// The real limits are enforced by the private bucket itself
// (file_size_limit + allowed_mime_types in the storage migration).
// Keep both lists in sync with that SQL file.

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024 // 10 MB

// mime type -> file extension we store. We build the extension from the mime type,
// not from the user's filename, so a file called "evil.html" can't sneak in.
export const ALLOWED_PHOTO_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

export const PHOTO_ACCEPT_ATTRIBUTE = Object.keys(ALLOWED_PHOTO_TYPES).join(',')

// Returns an error message (string) or null if the file is fine.
export function validatePhoto(file) {
  if (!file) return 'Choose a photo to upload.'
  if (!ALLOWED_PHOTO_TYPES[file.type]) {
    return 'That file type is not supported yet. Use a JPG, PNG, WebP, or GIF photo.'
  }
  if (file.size > MAX_PHOTO_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(1)
    return `That photo is ${mb} MB. The limit is ${MAX_PHOTO_BYTES / (1024 * 1024)} MB.`
  }
  return null
}
