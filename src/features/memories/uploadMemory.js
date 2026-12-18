import { uploadPhoto, removePhotos } from '../../services/storageService'
import { createMedia, linkMediaToCategories, deleteMedia } from '../../services/mediaService'
import { validatePhoto } from '../../utils/files'

// The full "add a memory" flow, in order:
//   1. upload the file to private Storage  -> get its path
//   2. insert a `media` row with that path
//   3. link the media row to every chosen category (media_categories)
// If a later step fails, we undo the earlier ones so we don't leave orphan files/rows behind.
// The original error is always re-thrown so the form can show it.
//
// LIMITATION (for Nataniel/Lynze): this is three separate requests, not one database
// transaction. A Postgres function (RPC) could make steps 2–3 atomic later.
export async function uploadMemory({ userId, file, caption, takenAt, categoryIds }) {
  const problem = validatePhoto(file)
  if (problem) throw new Error(problem)
  if (categoryIds.length === 0) throw new Error('Choose at least one category for this photo.')

  const filePath = await uploadPhoto(userId, file)

  let media
  try {
    media = await createMedia({ userId, filePath, caption, takenAt })
  } catch (error) {
    await cleanup({ filePath })
    throw error
  }

  try {
    await linkMediaToCategories(media.id, categoryIds)
  } catch (error) {
    await cleanup({ filePath, mediaId: media.id })
    throw error
  }

  return media
}

// Best-effort undo. If cleanup itself fails we log it (the original error still reaches the user).
async function cleanup({ filePath, mediaId }) {
  try {
    if (mediaId) await deleteMedia(mediaId)
    await removePhotos([filePath])
  } catch (cleanupError) {
    console.error('Could not clean up after a failed upload:', cleanupError)
  }
}
