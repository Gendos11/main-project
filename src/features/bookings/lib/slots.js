import { minutesToTime, overlaps, timeToMinutes } from '../../../shared/utils/time'

const STEP_MINUTES = 30

const normalizeBreaks = (breaks = []) => {
  return breaks.map((item) => ({
    start: timeToMinutes(item.start),
    end: timeToMinutes(item.end)
  }))
}

export const buildSlotsForDate = ({
  date,
  service,
  schedule,
  bookings,
  services
}) => {
  if (!service || !schedule || schedule.dayOff) {
    return []
  }

  const startMinutes = timeToMinutes(schedule.start)
  const endMinutes = timeToMinutes(schedule.end)
  const duration = service.durationMin
  const breaks = normalizeBreaks(schedule.breaks)

  const busy = bookings
    .filter(
      (booking) =>
        booking.status !== 'cancelled' && booking.date === date
    )
    .map((booking) => {
      const bookingService = services.find((item) => item.id === booking.serviceId)
      const bookingDuration = bookingService?.durationMin || duration
      const start = timeToMinutes(booking.time)
      return { start, end: start + bookingDuration }
    })

  const slots = []
  for (let time = startMinutes; time + duration <= endMinutes; time += STEP_MINUTES) {
    const slotEnd = time + duration
    const intersectsBreak = breaks.some((item) => overlaps(time, slotEnd, item.start, item.end))
    const intersectsBooking = busy.some((item) => overlaps(time, slotEnd, item.start, item.end))
    if (!intersectsBreak && !intersectsBooking) {
      slots.push({
        date,
        time: minutesToTime(time)
      })
    }
  }

  return slots
}

export const buildScheduleFromDefaults = (defaults, date) => {
  if (!defaults) {
    return {
      date,
      start: '10:00',
      end: '19:00',
      dayOff: false,
      breaks: []
    }
  }

  return {
    date,
    start: defaults.defaultStart,
    end: defaults.defaultEnd,
    dayOff: defaults.defaultDayOff,
    breaks: defaults.defaultBreaks || []
  }
}
