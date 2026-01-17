import { get, patch, post } from '../../../shared/api/baseApi'
import { getCollection } from '../../../shared/api/storage'
import { addDays, formatDate, startOfWeek } from '../../../shared/utils/date'
import { buildScheduleFromDefaults, buildSlotsForDate } from '../lib/slots'

const delay = (min = 300, max = 700) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const getDefaults = (barberId) => {
  const defaults = getCollection('barberDefaults')
  return defaults.find((item) => item.barberId === barberId)
}

const getScheduleForDate = (barberId, date) => {
  const schedules = getCollection('schedules')
  const schedule = schedules.find(
    (item) => item.barberId === barberId && item.date === date
  )
  if (schedule) {
    return schedule
  }
  const defaults = getDefaults(barberId)
  return { barberId, ...buildScheduleFromDefaults(defaults, date) }
}

export const fetchMyBookings = (clientId) =>
  get('bookings', (booking) => booking.clientId === clientId)

export const fetchBarberBookings = (barberId, weekStart) => {
  if (!weekStart) {
    return get('bookings', (booking) => booking.barberId === barberId)
  }
  const start = startOfWeek(weekStart)
  const end = addDays(start, 6)
  const startDate = formatDate(start)
  const endDate = formatDate(end)
  return get(
    'bookings',
    (booking) =>
      booking.barberId === barberId &&
      booking.date >= startDate &&
      booking.date <= endDate
  )
}

export const createBooking = async (payload) => {
  const existing = await get(
    'bookings',
    (booking) =>
      booking.barberId === payload.barberId &&
      booking.date === payload.date &&
      booking.time === payload.time &&
      booking.status !== 'cancelled'
  )

  if (existing.data.length) {
    throw new Error('Selected slot is already booked')
  }

  return post('bookings', {
    ...payload,
    status: 'pending',
    createdAt: Date.now()
  })
}

export const cancelMyBooking = (bookingId) => patch('bookings', bookingId, { status: 'cancelled' })

export const updateBookingStatus = (bookingId, status) =>
  patch('bookings', bookingId, { status })

export const fetchAvailableSlots = async ({ barberId, serviceId, date }) => {
  await delay()
  if (!barberId || !serviceId || !date) {
    return { data: [] }
  }
  const services = getCollection('services')
  const bookings = getCollection('bookings').filter(
    (booking) => booking.barberId === barberId
  )
  const service = services.find((item) => item.id === serviceId)
  if (!service) {
    return { data: [] }
  }
  const schedule = getScheduleForDate(barberId, date)
  const slots = buildSlotsForDate({
    date,
    service,
    schedule,
    bookings,
    services
  })
  return { data: slots }
}

export const fetchWeekAvailability = async ({ barberId, serviceId, weekStart }) => {
  await delay()
  if (!barberId || !serviceId || !weekStart) {
    return { data: {} }
  }
  const services = getCollection('services')
  const bookings = getCollection('bookings').filter(
    (booking) => booking.barberId === barberId
  )
  const service = services.find((item) => item.id === serviceId)
  if (!service) {
    return { data: {} }
  }
  const start = startOfWeek(weekStart)
  const schedules = {}

  for (let index = 0; index < 7; index += 1) {
    const date = formatDate(addDays(start, index))
    schedules[date] = getScheduleForDate(barberId, date)
  }

  const availability = {}
  Object.keys(schedules).forEach((date) => {
    const slots = buildSlotsForDate({
      date,
      service,
      schedule: schedules[date],
      bookings,
      services
    })
    availability[date] = slots.length
  })

  return { data: availability }
}
