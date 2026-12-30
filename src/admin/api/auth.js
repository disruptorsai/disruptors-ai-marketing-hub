/**
 * Admin Nexus Auth. Uses the centralized Supabase anon client.
 * Access requires a real Supabase session whose app_metadata.role is admin.
 */

import { supabase } from '../../lib/supabase-client.js'
import {
  getAdminSession,
  getAdminUser,
  isAdmin,
  onAuthStateChange,
  logoutAdmin,
  userHasAdminRole,
} from '../../lib/admin-auth.js'

export { supabase }
export { isAdmin, onAuthStateChange, logoutAdmin }

export const getSession = getAdminSession

export const checkAuth = async () => {
  try {
    const user = await getAdminUser()
    return {
      authenticated: !!user,
      user: user || null,
      isAdmin: userHasAdminRole(user)
    }
  } catch {
    return {
      authenticated: false,
      user: null,
      isAdmin: false
    }
  }
}
