import { createClient } from '@supabase/supabase-js'

// Values come from the ".env" file (see .env.example). Vite only exposes
// variables that start with VITE_ to the browser, so NEVER put the
// service_role key here — anything in this file ends up in the user's browser.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Placeholder values from .env.example do not count as "configured".
const looksReal = (value) => Boolean(value) && !value.startsWith('your-')

export const isSupabaseConfigured = looksReal(supabaseUrl) && looksReal(supabaseAnonKey)

// If credentials are missing we export `null` instead of a fake client.
// <App /> checks isSupabaseConfigured first and shows a setup screen,
// so the services below are never called without a real client.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Name of the PRIVATE bucket created by supabase/migrations/*_storage_bucket_and_policies.sql
export const PHOTO_BUCKET = import.meta.env.VITE_SUPABASE_BUCKET || 'memories'
