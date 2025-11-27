'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is on login page
    if (pathname === '/admin/login') {
      setIsLoading(false)
      return
    }

    // Check authentication (dummy check - nanti akan diganti dengan API)
    const token = localStorage.getItem('admin_token')
    if (token) {
      setIsAuthenticated(true)
      setIsLoading(false)
    } else {
      // Redirect to login if not authenticated
      router.push('/admin/login')
    }
  }, [pathname, router])

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't show layout for login page
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  // Show admin layout with navigation
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Admin Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">HR</span>
              </div>
              <span className="text-lg font-bold text-gray-900">HeyRaesa Admin</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Admin User</span>
              <button
                onClick={() => {
                  localStorage.removeItem('admin_token')
                  router.push('/admin/login')
                }}
                className="px-4 py-2 text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="flex-1">
        {children}
      </div>

      {/* Admin Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">HR</span>
              </div>
              <span className="text-sm font-bold text-gray-900">HeyRaesa Admin</span>
            </div>
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} HeyRaesa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}


