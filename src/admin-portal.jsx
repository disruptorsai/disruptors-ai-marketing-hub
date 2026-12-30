/**
 * Admin Portal: standalone entry point, isolated from public site routing.
 * Loaded only when the URL is under /admin.
 */

import React from 'react'
import { BrowserRouter } from 'react-router-dom'

const AdminRoutes = React.lazy(() => import('./admin/routes'))

export default function AdminPortal() {
  return (
    <BrowserRouter>
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="text-green-500 font-mono animate-pulse">
              LOADING_ADMIN_SYSTEM...
            </div>
          </div>
        }
      >
        <AdminRoutes />
      </React.Suspense>
    </BrowserRouter>
  )
}
