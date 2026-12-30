import { useEffect, lazy, Suspense } from 'react'
import './App.css'
import Pages from "@/pages/index.jsx"
import { Toaster } from "@/components/ui/toaster"
import { startVersionCheck } from '@/utils/versionCheck'

const AdminPortal = lazy(() => import('./admin-portal'))

function isAdminPath(pathname) {
  return pathname === '/admin' || pathname.startsWith('/admin/')
}

function App() {
  // Start version checking on mount
  useEffect(() => {
    // Check for new versions every 5 minutes
    startVersionCheck(5 * 60 * 1000);
  }, []);

  // Check for admin route BEFORE any other routing
  // This ensures admin panel is completely isolated from public site
  if (isAdminPath(window.location.pathname)) {
    return (
      <Suspense fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-green-500 font-mono animate-pulse">LOADING_ADMIN_SYSTEM...</div>
        </div>
      }>
        <AdminPortal />
      </Suspense>
    )
  }

  return (
    <>
      <Pages />
      <Toaster />
    </>
  )
}

export default App
