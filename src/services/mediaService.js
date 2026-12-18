import { supabase } from '../lib/supabaseClient'

// All `media` and `media_categories` table calls live here.
// (Uploading the actual file is in storageService.js; the step-by-step upload flow
//  that combines both is in features/memories/uploadMemory.js.)
// Owner: Nataniel (queries) with Lynze (upload flow).

const MEDIA_COLUMNS = 'id, file_path, caption, story, taken_at, location, created_at'

export async function createMedia({ userId, filePath, caption, takenAt }) {
  const { data, error } = await supabase
    .from('media')
    .insert({
      user_id: userId,
      file_path: filePath,
      caption: caption?.trim() || null,
      taken_at: takenAt || null,
    })
    .select(MEDIA_COLUMNS)
    .single()
  if (error) throw error
  return data
}

// One photo can be linked to many categories — no extra copies of the file.
export async function linkMediaToCategories(mediaId, categoryIds) {
  const rows = categoryIds.map((categoryId) => ({ media_id: mediaId, category_id: categoryId }))
  const { error } = await supabase.from('media_categories').insert(rows)
  if (error) throw error
}

// Deleting the media row also deletes its media_categories rows (ON DELETE CASCADE).
export async function deleteMedia(mediaId) {
  const { error } = await supabase.from('media').delete().eq('id', mediaId)
  if (error) throw error
}

// Newest photo first; photos with no date go last.
// "!inner" makes the join filter the media rows (not just the nested data).
export async function listMediaByCategory(categoryId) {
  const { data, error } = await supabase
    .from('media')
    .select(`${MEDIA_COLUMNS}, media_categories!inner(category_id)`)
    .eq('media_categories.category_id', categoryId)
    .order('taken_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}
