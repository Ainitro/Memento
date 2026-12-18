import { supabase } from '../lib/supabaseClient'

// All Supabase Auth calls live here. Components and hooks never import `supabase` for auth.
// Owner: Nataniel.

export async function signUp({ email, password, displayName }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    // Read by the handle_new_user() trigger to fill profiles.display_name.
    options: { data: { display_name: displayName } },
  })
  if (error) throw error
  // If "Confirm email" is ON in Supabase, there is no session until the user clicks the email link.
  return { user: data.user, needsEmailConfirmation: !data.session }
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.session
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

// Returns an unsubscribe function.
export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session))
  return () => data.subscription.unsubscribe()
}
