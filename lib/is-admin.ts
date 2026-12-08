import type { User } from '@supabase/supabase-js'

// Solo datos que el usuario NO puede editar: app_metadata (lo pone el servidor)
// y el correo confirmado. Nunca usar user_metadata para permisos.
export const ADMIN_EMAILS = ['gil.hnava@gmail.com']

export function isAdmin(user: User | null | undefined): boolean {
  if (!user) return false
  if (user.app_metadata?.role === 'admin') return true
  const email = user.email?.toLowerCase()
  return Boolean(email && user.email_confirmed_at && ADMIN_EMAILS.includes(email))
}
