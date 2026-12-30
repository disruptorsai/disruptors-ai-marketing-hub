/**
 * Admin Login Component
 * Supabase Auth only. Admin access requires app_metadata.role = admin.
 */

import React, { useState } from 'react'
import { supabase } from '../../lib/supabase-client'
import AdminOnboarding from '../components/AdminOnboarding'

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [loggedInEmail, setLoggedInEmail] = useState('')
  const [magicLinkSent, setMagicLinkSent] = useState(false)

  const finishIfAdmin = async (user, signedInEmail) => {
    const isAdminUser = user?.app_metadata?.role === 'admin'

    if (!isAdminUser) {
      await supabase.auth.signOut()
      throw new Error('Access denied. Admin role required.')
    }

    const hasSeenOnboarding = localStorage.getItem(`admin-onboarding-${signedInEmail}`)
    setLoggedInEmail(signedInEmail)
    sessionStorage.setItem('admin-user-email', signedInEmail)

    if (!hasSeenOnboarding) {
      setShowOnboarding(true)
    }

    setTimeout(() => {
      onSuccess({ authenticated: true })
    }, 500)
  }

  const handleSupabaseLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setMagicLinkSent(false)

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (authError) throw authError

      await finishIfAdmin(data.user, email)
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Invalid email or password')
      setLoading(false)
    }
  }

  const handleMagicLink = async () => {
    setError('')
    setMagicLinkSent(false)

    if (!email) {
      setError('Enter your email address to receive a sign-in link.')
      return
    }

    setLoading(true)
    try {
      const redirectTo = `${window.location.origin}/admin/secret`
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: redirectTo,
          shouldCreateUser: false
        }
      })
      if (otpError) throw otpError
      setMagicLinkSent(true)
    } catch (err) {
      console.error('Magic link error:', err)
      setError(err.message || 'Could not send a sign-in link')
    } finally {
      setLoading(false)
    }
  }

  const handleOnboardingClose = () => {
    setShowOnboarding(false)
    setTimeout(() => {
      onSuccess({ authenticated: true })
    }, 300)
  }

  return (
    <>
      {showOnboarding && (
        <AdminOnboarding
          userEmail={loggedInEmail}
          onClose={handleOnboardingClose}
        />
      )}

      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center z-50">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-cyan-500/10 animate-pulse" />

        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />

        <div className="relative z-10 w-full max-w-md p-8">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                Admin Nexus
              </h1>
              <p className="text-slate-400 text-sm">
                Secure access required
              </p>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-red-400 text-sm font-medium">{error}</p>
              </div>
            )}

            {magicLinkSent && (
              <div className="mb-4 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <p className="text-cyan-300 text-sm font-medium">Check your email for a sign-in link.</p>
              </div>
            )}

            <form onSubmit={handleSupabaseLogin} className="space-y-4">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-700/50 text-white px-4 py-3 rounded-lg focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="admin@disruptorsmedia.com"
                  required
                  disabled={loading}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-700/50 text-white px-4 py-3 rounded-lg focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>

              <button
                type="button"
                onClick={handleMagicLink}
                disabled={loading}
                className="w-full bg-slate-950/50 border border-slate-700/50 text-slate-200 font-medium py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:border-cyan-500/40"
              >
                Email me a sign-in link
              </button>

              <div className="text-center">
                <p className="text-slate-500 text-xs">
                  Sign in with a Disruptors admin account
                </p>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-800/50">
              <p className="text-slate-500 text-xs text-center">
                Disruptors & Co © 2025
              </p>
              <p className="text-slate-600 text-xs text-center mt-1">
                Unauthorized access prohibited
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
