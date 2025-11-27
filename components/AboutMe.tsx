'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AboutMe() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="bg-white">
      <section className="py-12 pt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className={`text-center mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-2">
              About Me
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Get to Know <span className="text-blue-600">Me</span>
            </h1>
            <p className="text-sm text-gray-600 max-w-xl mx-auto">
              Passionate about helping businesses grow and careers flourish
            </p>
          </div>
          
          {/* Main Content Card */}
          <div className={`relative bg-gradient-to-br from-white to-blue-50 rounded-2xl p-5 sm:p-6 lg:p-8 shadow-lg border border-blue-100 overflow-hidden group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative">
              <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
                {/* Profile Section */}
                <div className="flex-shrink-0 w-full md:w-auto">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-2xl overflow-hidden shadow-xl mx-auto md:mx-0">
                    <img 
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              
              {/* Content Section */}
              <div className="flex-1 space-y-4 w-full">
                <h2 className="text-lg font-bold text-gray-900">Hello, I'm Your Guide</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Welcome! I'm passionate about helping businesses grow and individuals 
                  achieve their career goals. With years of experience in business 
                  development and career coaching, I bring a unique perspective to every 
                  project.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  My mission is to provide high-quality services that make a real 
                  difference. Whether you're looking to elevate your business or navigate 
                  your career path, I'm here to guide you every step of the way.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600 mb-1">10+</div>
                  <div className="text-xs text-gray-600">Years</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-orange-600 mb-1">500+</div>
                  <div className="text-xs text-gray-600">Projects</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600 mb-1">98%</div>
                  <div className="text-xs text-gray-600">Success</div>
                  </div>
                </div>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Link 
                    href="/services"
                    className="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg text-center text-sm font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    View Services
                  </Link>
                  <Link 
                    href="/contact"
                    className="flex-1 px-6 py-2 bg-white text-gray-700 rounded-lg text-center text-sm font-semibold border border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Contact Me
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-white">
        <div className="max-w-2xl mx-auto px-4 lg:px-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-center shadow-lg animate-fade-in-up">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Let's Work Together
            </h2>
            <p className="text-sm text-blue-100 mb-6">
              Ready to take the next step? Get in touch and let's discuss how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link 
                href="/contact"
                className="px-5 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Me
              </Link>
              <Link 
                href="/services"
                className="px-5 py-2 bg-transparent text-white rounded-lg text-sm font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all duration-200 hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
