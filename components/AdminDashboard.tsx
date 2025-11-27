'use client'

import { useEffect, useState } from 'react'

interface Booking {
  id: string
  mentorName: string
  clientName: string
  email: string
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  amount: number
}

interface ReviewCV {
  id: string
  name: string
  email: string
  phone: string
  date: string
  status: 'pending' | 'in-review' | 'completed'
  amount: number
}

interface Mentor {
  id: string
  name: string
  role: string
  email: string
  available: boolean
  totalBookings: number
  rating: number
}

export default function AdminDashboard() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'bookings' | 'reviews' | 'mentors'>('dashboard')
  const [bookingsPage, setBookingsPage] = useState(1)
  const [reviewsPage, setReviewsPage] = useState(1)
  const [bookingsSearch, setBookingsSearch] = useState('')
  const [reviewsSearch, setReviewsSearch] = useState('')
  const itemsPerPage = 10

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    setBookingsPage(1)
  }, [bookingsSearch])

  useEffect(() => {
    setReviewsPage(1)
  }, [reviewsSearch])

  // Dummy data
  const stats = {
    totalBookings: 47,
    pendingBookings: 8,
    completedBookings: 35,
    totalRevenue: 7050000,
    pendingReviews: 12,
    completedReviews: 28,
    totalMentors: 3
  }

  const bookings: Booking[] = [
    { id: '1', mentorName: 'John Doe', clientName: 'Sarah Johnson', email: 'sarah@email.com', date: '2024-01-15', time: '10:00 - 11:00', status: 'confirmed', amount: 1500000 },
    { id: '2', mentorName: 'Jane Smith', clientName: 'Michael Chen', email: 'michael@email.com', date: '2024-01-16', time: '14:00 - 15:00', status: 'pending', amount: 1500000 },
    { id: '3', mentorName: 'Mike Johnson', clientName: 'Emily Rodriguez', email: 'emily@email.com', date: '2024-01-17', time: '09:00 - 10:00', status: 'completed', amount: 1500000 },
    { id: '4', mentorName: 'John Doe', clientName: 'David Kim', email: 'david@email.com', date: '2024-01-18', time: '15:00 - 16:00', status: 'confirmed', amount: 1500000 },
    { id: '5', mentorName: 'Jane Smith', clientName: 'Lisa Wang', email: 'lisa@email.com', date: '2024-01-19', time: '11:00 - 12:00', status: 'pending', amount: 1500000 },
    { id: '6', mentorName: 'Mike Johnson', clientName: 'Robert Brown', email: 'robert@email.com', date: '2024-01-20', time: '13:00 - 14:00', status: 'completed', amount: 1500000 },
    { id: '7', mentorName: 'John Doe', clientName: 'Maria Garcia', email: 'maria@email.com', date: '2024-01-21', time: '10:00 - 11:00', status: 'confirmed', amount: 1500000 },
    { id: '8', mentorName: 'Jane Smith', clientName: 'James Wilson', email: 'james@email.com', date: '2024-01-22', time: '14:00 - 15:00', status: 'pending', amount: 1500000 },
    { id: '9', mentorName: 'Mike Johnson', clientName: 'Patricia Martinez', email: 'patricia@email.com', date: '2024-01-23', time: '09:00 - 10:00', status: 'completed', amount: 1500000 },
    { id: '10', mentorName: 'John Doe', clientName: 'William Taylor', email: 'william@email.com', date: '2024-01-24', time: '15:00 - 16:00', status: 'confirmed', amount: 1500000 },
    { id: '11', mentorName: 'Jane Smith', clientName: 'Jennifer Anderson', email: 'jennifer@email.com', date: '2024-01-25', time: '11:00 - 12:00', status: 'pending', amount: 1500000 },
    { id: '12', mentorName: 'Mike Johnson', clientName: 'Richard Thomas', email: 'richard@email.com', date: '2024-01-26', time: '13:00 - 14:00', status: 'completed', amount: 1500000 },
  ]

  const reviews: ReviewCV[] = [
    { id: '1', name: 'Ahmad Fauzi', email: 'ahmad@email.com', phone: '081234567890', date: '2024-01-10', status: 'completed', amount: 29000 },
    { id: '2', name: 'Siti Nurhaliza', email: 'siti@email.com', phone: '081234567891', date: '2024-01-11', status: 'in-review', amount: 29000 },
    { id: '3', name: 'Budi Santoso', email: 'budi@email.com', phone: '081234567892', date: '2024-01-12', status: 'pending', amount: 29000 },
    { id: '4', name: 'Dewi Lestari', email: 'dewi@email.com', phone: '081234567893', date: '2024-01-13', status: 'completed', amount: 29000 },
    { id: '5', name: 'Rizki Pratama', email: 'rizki@email.com', phone: '081234567894', date: '2024-01-14', status: 'in-review', amount: 29000 },
    { id: '6', name: 'Andi Wijaya', email: 'andi@email.com', phone: '081234567895', date: '2024-01-15', status: 'completed', amount: 29000 },
    { id: '7', name: 'Sari Indah', email: 'sari@email.com', phone: '081234567896', date: '2024-01-16', status: 'pending', amount: 29000 },
    { id: '8', name: 'Bambang Setiawan', email: 'bambang@email.com', phone: '081234567897', date: '2024-01-17', status: 'in-review', amount: 29000 },
    { id: '9', name: 'Ratna Dewi', email: 'ratna@email.com', phone: '081234567898', date: '2024-01-18', status: 'completed', amount: 29000 },
    { id: '10', name: 'Eko Prasetyo', email: 'eko@email.com', phone: '081234567899', date: '2024-01-19', status: 'pending', amount: 29000 },
    { id: '11', name: 'Maya Sari', email: 'maya@email.com', phone: '081234567900', date: '2024-01-20', status: 'in-review', amount: 29000 },
    { id: '12', name: 'Agus Hidayat', email: 'agus@email.com', phone: '081234567901', date: '2024-01-21', status: 'completed', amount: 29000 },
  ]

  const mentors: Mentor[] = [
    { id: '1', name: 'John Doe', role: 'Career Advisor', email: 'john@heyraesa.com', available: true, totalBookings: 18, rating: 4.9 },
    { id: '2', name: 'Jane Smith', role: 'Career Coach', email: 'jane@heyraesa.com', available: true, totalBookings: 15, rating: 4.8 },
    { id: '3', name: 'Mike Johnson', role: 'Career Consultant', email: 'mike@heyraesa.com', available: true, totalBookings: 14, rating: 5.0 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return 'bg-green-100 text-green-700'
      case 'pending':
      case 'in-review':
        return 'bg-yellow-100 text-yellow-700'
      case 'cancelled':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const filteredBookings = bookings.filter((booking) => {
    if (!bookingsSearch) return true
    const searchLower = bookingsSearch.toLowerCase()
    return (
      booking.clientName.toLowerCase().includes(searchLower) ||
      booking.email.toLowerCase().includes(searchLower) ||
      booking.mentorName.toLowerCase().includes(searchLower) ||
      booking.status.toLowerCase().includes(searchLower) ||
      booking.date.includes(searchLower)
    )
  })

  const filteredReviews = reviews.filter((review) => {
    if (!reviewsSearch) return true
    const searchLower = reviewsSearch.toLowerCase()
    return (
      review.name.toLowerCase().includes(searchLower) ||
      review.email.toLowerCase().includes(searchLower) ||
      review.phone.includes(searchLower) ||
      review.status.toLowerCase().includes(searchLower) ||
      review.date.includes(searchLower)
    )
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className={`mb-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Admin <span className="text-blue-600">Dashboard</span>
            </h1>
            <p className="text-sm text-gray-600">Manage bookings, reviews, and mentors</p>
          </div>

          {/* Tabs */}
          <div className={`mb-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="flex flex-wrap gap-2 border-b border-gray-200">
              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'bookings', label: 'Bookings' },
                { id: 'reviews', label: 'CV Reviews' },
                { id: 'mentors', label: 'Mentors' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className={`space-y-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Total Bookings</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Pending Bookings</p>
                      <p className="text-2xl font-bold text-yellow-600">{stats.pendingBookings}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Total Revenue</p>
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalRevenue)}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">CV Reviews</p>
                      <p className="text-2xl font-bold text-purple-600">{stats.pendingReviews + stats.completedReviews}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Bookings</h3>
                  <div className="space-y-3">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{booking.clientName}</p>
                          <p className="text-xs text-gray-600">{booking.mentorName} • {booking.date}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent CV Reviews</h3>
                  <div className="space-y-3">
                    {reviews.slice(0, 5).map((review) => (
                      <div key={review.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                          <p className="text-xs text-gray-600">{review.date}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(review.status)}`}>
                          {review.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900">All Bookings</h2>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={bookingsSearch}
                    onChange={(e) => setBookingsSearch(e.target.value)}
                    placeholder="Search by client name, email, mentor, or status..."
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Client</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Mentor</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Date & Time</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredBookings
                      .slice((bookingsPage - 1) * itemsPerPage, bookingsPage * itemsPerPage)
                      .map((booking) => (
                        <tr key={booking.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{booking.clientName}</p>
                              <p className="text-xs text-gray-500">{booking.email}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-gray-900">{booking.mentorName}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-gray-900">{booking.date}</p>
                            <p className="text-xs text-gray-500">{booking.time}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm font-semibold text-gray-900">{formatCurrency(booking.amount)}</p>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-between">
                <p className="text-xs text-gray-600">
                  Showing {(bookingsPage - 1) * itemsPerPage + 1} to {Math.min(bookingsPage * itemsPerPage, filteredBookings.length)} of {filteredBookings.length} bookings
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBookingsPage(prev => Math.max(1, prev - 1))}
                    disabled={bookingsPage === 1}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setBookingsPage(prev => prev + 1)}
                    disabled={bookingsPage * itemsPerPage >= filteredBookings.length}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900">CV Reviews</h2>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={reviewsSearch}
                    onChange={(e) => setReviewsSearch(e.target.value)}
                    placeholder="Search by name, email, phone, or status..."
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Contact</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredReviews
                      .slice((reviewsPage - 1) * itemsPerPage, reviewsPage * itemsPerPage)
                      .map((review) => (
                        <tr key={review.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-gray-900">{review.email}</p>
                            <p className="text-xs text-gray-500">{review.phone}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-gray-900">{review.date}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm font-semibold text-gray-900">{formatCurrency(review.amount)}</p>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(review.status)}`}>
                              {review.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-between">
                <p className="text-xs text-gray-600">
                  Showing {(reviewsPage - 1) * itemsPerPage + 1} to {Math.min(reviewsPage * itemsPerPage, filteredReviews.length)} of {filteredReviews.length} reviews
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setReviewsPage(prev => Math.max(1, prev - 1))}
                    disabled={reviewsPage === 1}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setReviewsPage(prev => prev + 1)}
                    disabled={reviewsPage * itemsPerPage >= filteredReviews.length}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mentors Tab */}
          {activeTab === 'mentors' && (
            <div className={`space-y-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              {mentors.map((mentor) => (
                <div key={mentor.id} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{mentor.name}</h3>
                        <p className="text-sm text-gray-600">{mentor.role}</p>
                        <p className="text-xs text-gray-500 mt-1">{mentor.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Total Bookings</p>
                        <p className="text-lg font-bold text-gray-900">{mentor.totalBookings}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Rating</p>
                        <p className="text-lg font-bold text-yellow-600">{mentor.rating}</p>
                      </div>
                      <div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          mentor.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {mentor.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

