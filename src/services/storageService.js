import { supabase, PHOTO_BUCKET } from '../lib/supabaseClient'
import { ALLOWED_PHOTO_TYPES } from '../utils/files'

// All Supabase Storage calls live here. The bucket is PRIVATE:
//  - we save the *path* (not a URL) in media.file_path
//  - we show photos with short-lived signed URLs
// Owner: Lynze.

// How long a signed URL works. After this the image link stops working until the
// page loads fresh URLs (a refresh is enough). Short on purpose.
export const SIGNED_URL_SECONDS = 60 * 60 // 1 hour

// Uploads one photo to "<userId>/<random-uuid>.<ext>" and returns that path.
// The first folder MUST be the user's id — the Storage policies enforce it.
export async function uploadPhoto(userId, file) {
  const extension = ALLOWED_PHOTO_TYPES[file.type]
  if (!extension) throw new Error('Unsupported photo type.')

  const filePath = `${userId}/${crypto.randomUUID()}.${extension}`
  const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(filePath, file, {
    contentType: file.type,
    upsert: false, // never overwrite an existing file
    cacheControl: '3600',
  })
  if (error) throw error
  return filePath
}

// Turns a list of stored paths into a { path: signedUrl } lookup.
// Paths that fail to sign are left out, so callers can show a "can't load" state.
export async function createSignedUrls(filePaths, expiresIn = SIGNED_URL_SECONDS) {
  if (filePaths.length === 0) return {}

  const { data, error } = await supabase.storage
    .from(PHOTO_BUCKET)
    .createSignedUrls(filePaths, expiresIn)
  if (error) throw error

  const urlByPath = {}
  for (const item of data) {
    if (item.signedUrl && !item.error) urlByPath[item.path] = item.signedUrl
  }
  return urlByPath
}

export async function removePhotos(filePaths) {
  const { error } = await supabase.storage.from(PHOTO_BUCKET).remove(filePaths)
  if (error) throw error
}
