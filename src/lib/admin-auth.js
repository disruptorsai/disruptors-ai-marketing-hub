/**
 * Shared admin session checks. Safe to import from public and admin code.
 * Admin access requires a Supabase session whose app_metadata.role is admin.
 * user_metadata is writable by the signed-in user and must not be trusted.
 */

import { supabase } from './supabase-client.js'

export const getAdminSession = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

export const getAdminUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

export function userHasAdminRole(user) {
  return user?.app_metadata?.role === 'admin'
}

export const isAdmin = async () => {
  try {
    const user = await getAdminUser()
    return userHasAdminRole(user)
  } catch {
    return false
  }
}

export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange(callback)
}

export const logoutAdmin = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error

  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('admin-session')
    sessionStorage.removeItem('admin-user-email')
    sessionStorage.removeItem('disruptors_admin')
  }
}
