import { supabase } from '../lib/supabaseClient'

// All `categories` table calls live here. Row Level Security makes sure each query
// only ever sees the signed-in user's rows, but we still send user_id on insert
// because the column is required (and RLS verifies it matches the signed-in user).
// Owner: Nataniel.

// Pass a section key ('family' | 'friends' | 'me') to filter, or nothing for all sections.
export async function listCategories(section) {
  let query = supabase
    .from('categories')
    .select('id, section, name, cover_photo_id, created_at')
    .order('name', { ascending: true })

  if (section) query = query.eq('section', section)

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getCategory(categoryId) {
  const { data, error } = await supabase
    .from('categories')
    .select('id, section, name, cover_photo_id, created_at')
    .eq('id', categoryId)
    .maybeSingle() // null (not an error) when it doesn't exist or isn't yours
  if (error) throw error
  return data
}

export async function createCategory({ userId, section, name }) {
  const { data, error } = await supabase
    .from('categories')
    .insert({ user_id: userId, section, name: name.trim() })
    .select('id, section, name, cover_photo_id, created_at')
    .single()

  // 23505 = unique violation (same name already exists in this section)
  if (error?.code === '23505') {
    throw new Error(`You already have a "${name.trim()}" in this section.`)
  }
  if (error) throw error
  return data
}
