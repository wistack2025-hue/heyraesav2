'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Services() {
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
            Our Services
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            What We <span className="text-blue-600">Offer</span>
          </h1>
          <p className="text-sm text-gray-600 max-w-xl mx-auto">
            Premium solutions designed to transform your business
          </p>
        </div>
        
        {/* Business Class */}
        <div className={`mb-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl p-5 sm:p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900">Business Class</h2>
                  <p className="text-xs text-gray-500">Premium Solutions</p>
                </div>
                {/* Price Badge */}
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-md">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-bold">Rp 1.500k</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Transform your business with our premium Business Class services. 
                We provide comprehensive solutions tailored to help your company 
                achieve its goals and reach new heights.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1.5 bg-white text-blue-600 rounded-lg text-xs font-semibold shadow-sm border border-blue-100">Strategy</span>
                <span className="px-3 py-1.5 bg-white text-blue-600 rounded-lg text-xs font-semibold shadow-sm border border-blue-100">Development</span>
                <span className="px-3 py-1.5 bg-white text-blue-600 rounded-lg text-xs font-semibold shadow-sm border border-blue-100">Planning</span>
              </div>
              
              <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg text-xs font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Career Compass */}
        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl p-5 sm:p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900">Career Compass</h2>
                  <p className="text-xs text-gray-500">Career Guidance</p>
                </div>
                {/* 1 on 1 Badge */}
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-md">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-sm font-bold">1 on 1</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Navigate your career path with confidence using our Career Compass 
                program. Get personalized guidance from experienced professionals.
              </p>
              
              {/* Team Members */}
              <div className="grid grid-cols-1 gap-3 mb-6">
                {[
                  { 
                    name: 'John Doe', 
                    role: 'Career Advisor', 
                    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                    experience: '10+ Years',
                    specialization: 'Business Strategy',
                    rating: '4.9',
                    bio: 'Expert in helping professionals navigate career transitions and achieve their goals through strategic planning and personalized guidance.'
                  },
                  { 
                    name: 'Jane Smith', 
                    role: 'Career Coach', 
                    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
                    experience: '8+ Years',
                    specialization: 'Career Development',
                    rating: '4.8',
                    bio: 'Passionate about empowering individuals to discover their strengths and build successful career paths with confidence.'
                  },
                  { 
                    name: 'Mike Johnson', 
                    role: 'Career Consultant', 
                    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
                    experience: '12+ Years',
                    specialization: 'Leadership Coaching',
                    rating: '5.0',
                    bio: 'Dedicated to developing leadership skills and helping executives reach their full potential through proven coaching methodologies.'
                  }
                ].map((person, index) => (
                  <div 
                    key={person.name}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {/* Profile Image */}
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-blue-100">
                      <img 
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Profile Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-gray-900 mb-0.5">{person.name}</h3>
                      <p className="text-xs text-gray-600 mb-2">{person.role}</p>
                      <p className="text-xs text-gray-600 mb-2 leading-relaxed">{person.bio}</p>
                      <div className="flex flex-wrap gap-3 text-[10px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {person.experience}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {person.specialization}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          {person.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-xs font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Buy Coffee
              </button>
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
              Ready to Get Started?
            </h2>
            <p className="text-sm text-blue-100 mb-6">
              Choose the service that fits your needs and let's begin your journey to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link 
                href="/contact"
                className="px-5 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Get Started Now
              </Link>
              <Link 
                href="/about-me"
                className="px-5 py-2 bg-transparent text-white rounded-lg text-sm font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all duration-200 hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
