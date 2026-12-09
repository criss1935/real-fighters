import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase public environment variables')
}

// ✅ SOLO cliente público (frontend)
// Real Fighters vive en el schema `rf` del proyecto compartido de DC Consulting.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: { schema: 'rf' },
})
