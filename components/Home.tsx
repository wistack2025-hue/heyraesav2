'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer Business Class services for business transformation and Career Compass program for career guidance. Both services are designed to help you achieve your goals with expert support."
    },
    {
      question: "How long does it take to see results?",
      answer: "Results vary depending on your specific needs and goals. Typically, clients start seeing improvements within the first few weeks of engagement. We work closely with you to ensure measurable progress."
    },
    {
      question: "Do you offer consultations?",
      answer: "Yes! We offer free initial consultations to discuss your needs and how we can help. Contact us through our contact page to schedule a consultation at your convenience."
    },
    {
      question: "What makes your services different?",
      answer: "Our services combine years of experience with personalized approaches. We don't believe in one-size-fits-all solutions. Every client receives tailored guidance based on their unique situation and goals."
    },
    {
      question: "How can I get started?",
      answer: "Getting started is easy! Simply visit our Services page to learn more about our offerings, or contact us directly through the Contact page. We'll guide you through the next steps."
    }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(249,115,22,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        <div className="relative z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <div className="mb-6">
                <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-6">
                  Welcome
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Transform Your <span className="text-blue-600">Business</span>
              </h1>
              
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Discover innovative solutions and expert guidance to elevate your business 
                and accelerate your career growth
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <Link 
                  href="/services"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2 justify-center"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Explore Services
                </Link>
                
                <Link 
                  href="/contact"
                  className="px-5 py-2.5 bg-white text-gray-700 rounded-lg text-sm font-semibold border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2 justify-center"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Us
                </Link>
              </div>
              
              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="text-2xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-xs text-gray-600">Happy Clients</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="text-2xl font-bold text-orange-600 mb-1">98%</div>
                  <div className="text-xs text-gray-600">Success Rate</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="text-2xl font-bold text-blue-600 mb-1">10+</div>
                  <div className="text-xs text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Image */}
            <div className="flex items-center justify-center mt-8 lg:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face"
                alt="Professional woman"
                className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-cover rounded-xl"
              />
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-3">
              FAQ
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
            <p className="text-sm text-gray-600">
              Find answers to common questions about our services
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-sm font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-3">
              Testimonials
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              What Our <span className="text-blue-600">Clients Say</span>
            </h2>
            <p className="text-xs text-gray-600">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>
          
          <div className="overflow-hidden">
            <div className="flex gap-4 animate-scroll">
              {[
                {
                  name: "Sarah Johnson",
                  role: "CEO, TechStart Inc.",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "The Business Class service transformed our company. Their strategic approach helped us achieve our goals faster than we ever imagined."
                },
                {
                  name: "Michael Chen",
                  role: "Marketing Director",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Career Compass gave me the clarity I needed. The personalized guidance was exactly what I was looking for to advance my career."
                },
                {
                  name: "Emily Rodriguez",
                  role: "Entrepreneur",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Outstanding service! The team is professional, responsive, and truly cares about your success. Highly recommended!"
                },
                {
                  name: "David Kim",
                  role: "Business Owner",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Excellent guidance throughout the entire process. They really understand what businesses need to succeed."
                },
                {
                  name: "Lisa Wang",
                  role: "HR Manager",
                  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "The Career Compass program is amazing! It helped me and my team members find clarity in our career paths."
                },
                {
                  name: "James Taylor",
                  role: "Startup Founder",
                  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Professional, knowledgeable, and results-driven. They exceeded all our expectations!"
                },
                {
                  name: "Maria Garcia",
                  role: "Operations Director",
                  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Their strategic insights were invaluable. We saw immediate improvements in our business operations."
                },
                {
                  name: "Robert Brown",
                  role: "Career Changer",
                  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "The best investment I've made in my career. The guidance was personalized and incredibly helpful."
                },
                {
                  name: "Jennifer Lee",
                  role: "Executive",
                  image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Outstanding support and expertise. They helped us navigate complex business challenges with ease."
                }
              ].map((testimonial, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex-shrink-0 w-72"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-[10px] text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {[
                {
                  name: "Sarah Johnson",
                  role: "CEO, TechStart Inc.",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "The Business Class service transformed our company. Their strategic approach helped us achieve our goals faster than we ever imagined."
                },
                {
                  name: "Michael Chen",
                  role: "Marketing Director",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Career Compass gave me the clarity I needed. The personalized guidance was exactly what I was looking for to advance my career."
                },
                {
                  name: "Emily Rodriguez",
                  role: "Entrepreneur",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
                  rating: 5,
                  text: "Outstanding service! The team is professional, responsive, and truly cares about your success. Highly recommended!"
                }
              ].map((testimonial, index) => (
                <div 
                  key={`duplicate-${index}`}
                  className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex-shrink-0 w-72"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-[10px] text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-white">
        <div className="max-w-2xl mx-auto px-4 lg:px-6">
          <div className="relative rounded-xl p-8 text-center shadow-lg animate-fade-in-up overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 animate-gradient-x"></div>
            <div className="relative z-10">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                Ready to Transform Your Business?
              </h2>
              <p className="text-sm text-blue-100 mb-6">
                Let's work together to achieve your goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link 
                  href="/services"
                  className="px-5 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Explore Services
                </Link>
                <Link 
                  href="/contact"
                  className="px-5 py-2 bg-transparent text-white rounded-lg text-sm font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all duration-200 hover:scale-105 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
