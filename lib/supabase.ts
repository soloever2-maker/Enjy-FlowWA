// Read-only Supabase client for the marketing site.
// Uses ONLY the public anon key — never the service role.
// The env vars win when set. Otherwise the project's public URL and anon
// key are used (both are public by design and already shipped to every
// visitor's browser), so preview builds show live data too.
import { createClient, SupabaseClient } from '@supabase/supabase-js'

const PUBLIC_URL = 'https://vofputaakaqijednnksf.supabase.co'
const PUBLIC_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvZnB1dGFha2FxaWplZG5ua3NmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MTA2OTMsImV4cCI6MjA5Nzk4NjY5M30.DTJoBpTrNRw-vto-GLlhThq8TyE7qgZD63fHeUW4Ai8'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || PUBLIC_URL
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || PUBLIC_ANON_KEY

export const supabase: SupabaseClient | null =
  url && anon ? createClient(url, anon) : null
