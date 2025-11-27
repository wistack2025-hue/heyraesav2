'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => {
    return pathname === path || (path === '/home' && pathname === '/')
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/home" className="flex items-center gap-2 group" onClick={closeMenu}>
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xs">HR</span>
            </div>
            <span className="text-lg font-bold text-gray-900">
              HeyRaesa
            </span>
          </Link>
          
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-1">
            <li>
              <Link
                href="/home"
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 relative ${
                  isActive('/home')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10">Home</span>
                {isActive('/home') && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 relative ${
                  isActive('/services')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10">Services</span>
                {isActive('/services') && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </Link>
            </li>
            <li>
              <Link
                href="/review-cv"
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 relative ${
                  isActive('/review-cv')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10">Review CV</span>
                {isActive('/review-cv') && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </Link>
            </li>
            <li>
              <Link
                href="/about-me"
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 relative ${
                  isActive('/about-me')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10">About Me</span>
                {isActive('/about-me') && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 relative ${
                  isActive('/contact')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10">Contact</span>
                {isActive('/contact') && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <ul className="flex flex-col py-2">
              <li>
                <Link
                  href="/home"
                  onClick={closeMenu}
                  className={`block px-4 py-3 font-medium text-sm transition-all duration-200 ${
                    isActive('/home')
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  onClick={closeMenu}
                  className={`block px-4 py-3 font-medium text-sm transition-all duration-200 ${
                    isActive('/services')
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/review-cv"
                  onClick={closeMenu}
                  className={`block px-4 py-3 font-medium text-sm transition-all duration-200 ${
                    isActive('/review-cv')
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  Review CV
                </Link>
              </li>
              <li>
                <Link
                  href="/about-me"
                  onClick={closeMenu}
                  className={`block px-4 py-3 font-medium text-sm transition-all duration-200 ${
                    isActive('/about-me')
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className={`block px-4 py-3 font-medium text-sm transition-all duration-200 ${
                    isActive('/contact')
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
