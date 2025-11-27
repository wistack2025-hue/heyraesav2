'use client'

import { useEffect, useState } from 'react'

interface TimeSlot {
  id: string
  time: string
  available: boolean
}

interface MentorSchedule {
  date: number
  timeSlots: TimeSlot[]
}

interface Mentor {
  id: string
  name: string
  role: string
  image: string
  available: boolean
  schedules: MentorSchedule[]  // Jadwal per tanggal untuk mentor ini
  availableDates: number[]  // Tanggal yang available untuk mentor ini
  bookedDates: number[]      // Tanggal yang sudah terbooking untuk mentor ini
}

interface CalendarDate {
  date: number
  status: 'available' | 'booked' | 'past' | 'today'
}

export default function MentorBooking() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedMentorId, setSelectedMentorId] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Get current month and year
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()
  const today = now.getDate()

  // Get first day of month and number of days
  const firstDay = new Date(currentYear, currentMonth, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  // Helper function to generate time slots for a specific date
  const generateTimeSlotsForDate = (mentorId: string, date: number): TimeSlot[] => {
    // Setiap mentor memiliki jadwal berbeda per tanggal
    const baseSlots: { [key: string]: TimeSlot[] } = {
      '1': [ // John Doe
        { id: `${mentorId}-${date}-1`, time: '09:00 - 10:00', available: true },
        { id: `${mentorId}-${date}-2`, time: '10:00 - 11:00', available: true },
        { id: `${mentorId}-${date}-3`, time: '14:00 - 15:00', available: true },
        { id: `${mentorId}-${date}-4`, time: '15:00 - 16:00', available: date % 2 === 0 }, // Alternating availability
        { id: `${mentorId}-${date}-5`, time: '16:00 - 17:00', available: true },
      ],
      '2': [ // Jane Smith
        { id: `${mentorId}-${date}-1`, time: '09:00 - 10:00', available: date % 3 !== 0 },
        { id: `${mentorId}-${date}-2`, time: '10:00 - 11:00', available: true },
        { id: `${mentorId}-${date}-3`, time: '11:00 - 12:00', available: true },
        { id: `${mentorId}-${date}-4`, time: '14:00 - 15:00', available: true },
        { id: `${mentorId}-${date}-5`, time: '15:00 - 16:00', available: date % 2 === 1 },
      ],
      '3': [ // Mike Johnson
        { id: `${mentorId}-${date}-1`, time: '10:00 - 11:00', available: true },
        { id: `${mentorId}-${date}-2`, time: '13:00 - 14:00', available: true },
        { id: `${mentorId}-${date}-3`, time: '14:00 - 15:00', available: date % 4 !== 0 },
        { id: `${mentorId}-${date}-4`, time: '15:00 - 16:00', available: true },
        { id: `${mentorId}-${date}-5`, time: '16:00 - 17:00', available: true },
      ]
    }
    return baseSlots[mentorId] || []
  }

  // Mock data mentors dengan jadwal per mentor
  const mentors: Mentor[] = [
    {
      id: '1',
      name: 'John Doe',
      role: 'Career Advisor',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      available: true,
      availableDates: [3, 5, 7, 10, 12, 15, 18, 20, 22, 25, 27, 28, 30], // Tanggal available untuk John
      bookedDates: [2, 4, 6, 9, 11, 14, 16, 19, 21, 24, 26, 29], // Tanggal booked untuk John
      schedules: [] // Will be generated dynamically
    },
    {
      id: '2',
      name: 'Jane Smith',
      role: 'Career Coach',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
      available: true,
      availableDates: [2, 4, 8, 11, 13, 16, 19, 21, 23, 26, 28, 30], // Tanggal available untuk Jane
      bookedDates: [3, 5, 7, 10, 12, 15, 18, 20, 22, 25, 27, 29], // Tanggal booked untuk Jane
      schedules: [] // Will be generated dynamically
    },
    {
      id: '3',
      name: 'Mike Johnson',
      role: 'Career Consultant',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      available: true,
      availableDates: [1, 4, 6, 9, 12, 14, 17, 20, 23, 25, 27, 29], // Tanggal available untuk Mike
      bookedDates: [2, 5, 7, 10, 11, 15, 18, 21, 22, 24, 26, 28, 30], // Tanggal booked untuk Mike
      schedules: [] // Will be generated dynamically
    }
  ]

  // Get selected mentor
  const selectedMentor = mentors.find(m => m.id === selectedMentorId) || null

  // Get date status based on selected mentor
  const getDateStatus = (date: number, mentor: Mentor | null): 'available' | 'booked' | 'past' | 'today' => {
    if (date === today) return 'today'
    if (date < today) return 'past'
    if (!mentor) return 'past'
    if (mentor.availableDates.includes(date)) return 'available'
    if (mentor.bookedDates.includes(date)) return 'booked'
    return 'past'
  }

  // Generate calendar dates based on selected mentor
  const calendarDates: CalendarDate[] = []
  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDates.push({ date: 0, status: 'past' })
  }
  // Days of the month
  for (let date = 1; date <= daysInMonth; date++) {
    calendarDates.push({ date, status: getDateStatus(date, selectedMentor) })
  }

  const handleBookSlot = (mentorId: string, slotId: string) => {
    const mentor = mentors.find(m => m.id === mentorId)
    const slot = mentor?.timeSlots.find(s => s.id === slotId)
    
    if (slot && slot.available) {
      setSelectedSlot(slotId)
      // Here you would typically show a booking confirmation modal or redirect
      alert(`Booking confirmed!\nMentor: ${mentor?.name}\nTime: ${slot.time}`)
    }
  }

  return (
    <div className="bg-white">
      <section className="py-12 pt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className={`text-center mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-2">
              Mentor Booking
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Book Your <span className="text-blue-600">1-on-1 Session</span>
            </h1>
            <p className="text-sm text-gray-600 max-w-xl mx-auto">
              Select a mentor and choose your preferred time slot for a personalized career guidance session.
            </p>
          </div>

          {/* Two Column Layout */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            {/* Left Column - Mentors List */}
            <div className="flex flex-col gap-4 w-full">
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  onClick={() => {
                    setSelectedMentorId(selectedMentorId === mentor.id ? null : mentor.id)
                    setSelectedDate(null)
                  }}
                  className={`bg-white rounded-lg border-2 transition-all duration-200 cursor-pointer overflow-hidden ${
                    selectedMentorId === mentor.id
                      ? 'border-blue-500 shadow-lg'
                      : 'border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300'
                  }`}
                >
                  {/* Mentor Info - Same height as About Me card */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-blue-100">
                        <img
                          src={mentor.image}
                          alt={mentor.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-900 mb-1">{mentor.name}</h3>
                        <p className="text-xs text-gray-600 mb-3">{mentor.role}</p>
                        {mentor.available ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Available
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-semibold">
                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                            Unavailable
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column - Calendar & Time Slots */}
            {selectedMentor ? (
              <div className="space-y-4">
                {/* Calendar Preview */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-md p-2">
                  <div className="mb-1.5 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-blue-100">
                      <img
                        src={selectedMentor.image}
                        alt={selectedMentor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xs font-bold text-gray-900">
                        {monthNames[currentMonth]} {currentYear}
                      </h2>
                      <p className="text-[9px] text-gray-600 mt-0.5">
                        Schedule for {selectedMentor.name}
                      </p>
                    </div>
                  </div>

                  {/* Legend - Compact */}
                  <div className="flex flex-wrap gap-1.5 mb-1.5 pb-1.5 border-b border-gray-200">
                    <div className="flex items-center gap-0.5">
                      <div className="w-1.5 h-1.5 rounded bg-green-100 border border-green-300"></div>
                      <span className="text-[7px] text-gray-700">Available</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <div className="w-1.5 h-1.5 rounded bg-red-100 border border-red-300"></div>
                      <span className="text-[7px] text-gray-700">Booked</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <div className="w-1.5 h-1.5 rounded bg-blue-100 border-2 border-blue-500"></div>
                      <span className="text-[7px] text-gray-700">Today</span>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {/* Day Headers */}
                    {dayNames.map((day) => (
                      <div key={day} className="text-center text-[9px] font-semibold text-gray-600 py-0.5">
                        {day}
                      </div>
                    ))}

                    {/* Calendar Dates */}
                    {calendarDates.map((calDate, index) => {
                      if (calDate.date === 0) {
                        return <div key={`empty-${index}`} className="w-8 h-8"></div>
                      }

                      const isSelected = selectedDate === calDate.date
                      let bgColor = ''
                      let borderColor = ''
                      let textColor = 'text-gray-700'

                      switch (calDate.status) {
                        case 'available':
                          bgColor = 'bg-green-50'
                          borderColor = isSelected ? 'border-2 border-green-500' : 'border border-green-300'
                          textColor = 'text-green-700 font-semibold'
                          break
                        case 'booked':
                          bgColor = 'bg-red-50'
                          borderColor = isSelected ? 'border-2 border-red-500' : 'border border-red-300'
                          textColor = 'text-red-700 font-semibold'
                          break
                        case 'today':
                          bgColor = 'bg-blue-50'
                          borderColor = isSelected ? 'border-2 border-blue-600' : 'border-2 border-blue-500'
                          textColor = 'text-blue-700 font-bold'
                          break
                        default:
                          bgColor = 'bg-gray-50'
                          borderColor = 'border border-gray-300'
                          textColor = 'text-gray-400'
                      }

                      return (
                        <button
                          key={calDate.date}
                          onClick={() => {
                            if ((calDate.status === 'available' || calDate.status === 'booked') && selectedMentor) {
                              setSelectedDate(calDate.date)
                              // TODO: Fetch time slots from database for this date
                              // Example: fetchTimeSlots(selectedMentor.id, selectedDate)
                            }
                          }}
                          disabled={calDate.status === 'past' || !selectedMentor}
                          className={`w-8 h-8 flex items-center justify-center rounded ${bgColor} ${borderColor} ${textColor} text-xs transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                            calDate.status === 'available' || calDate.status === 'booked' ? 'cursor-pointer' : ''
                          }`}
                        >
                          {calDate.date}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Time Slots - Appears when date is selected */}
                {selectedDate && (
                  <div className="bg-white rounded-xl border border-gray-200 shadow-md p-4">
                    <div className="mb-3">
                      <h3 className="text-sm font-bold text-gray-900">
                        Time Slots
                      </h3>
                      <p className="text-[10px] text-gray-600 mt-0.5">
                        {monthNames[currentMonth]} {selectedDate}, {currentYear} - {selectedMentor.name}
                      </p>
                    </div>
                    
                    {getDateStatus(selectedDate, selectedMentor) === 'available' && (() => {
                      // Generate time slots untuk tanggal yang dipilih dan mentor yang dipilih
                      const timeSlotsForDate = generateTimeSlotsForDate(selectedMentor.id, selectedDate)
                      const availableSlots = timeSlotsForDate.filter(slot => slot.available)
                      
                      return (
                        <div>
                          {availableSlots.length > 0 ? (
                            <div className="grid grid-cols-2 gap-2">
                              {availableSlots.map((slot) => (
                                <button
                                  key={slot.id}
                                  onClick={() => handleBookSlot(selectedMentor.id, slot.id)}
                                  className="px-3 py-2 text-xs font-medium text-green-700 bg-green-50 border border-green-300 rounded-lg hover:bg-green-100 hover:border-green-400 transition-colors duration-200"
                                >
                                  {slot.time}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-gray-500 text-center py-4">No available time slots for this date</p>
                          )}
                        </div>
                      )
                    })()}
                    {getDateStatus(selectedDate, selectedMentor) === 'booked' && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-xs text-red-700 font-semibold text-center">✗ Fully booked for this date</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Placeholder when no date selected */}
                {!selectedDate && (
                  <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-center">
                    <p className="text-sm text-gray-500">Select a date to view available time slots</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-8 text-center flex items-center justify-center">
                <p className="text-sm text-gray-500">Select a mentor to view their calendar</p>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className={`bg-blue-50 rounded-xl p-6 border border-blue-200 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Booking Information</h3>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• Sessions are 1 hour long</li>
                  <li>• All times are in your local timezone</li>
                  <li>• You will receive a confirmation email after booking</li>
                  <li>• You can reschedule up to 24 hours before your session</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

