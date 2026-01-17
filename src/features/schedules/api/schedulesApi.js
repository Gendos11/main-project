import { getCollection, setItem } from '../../../shared/api/storage'

const delay = (min = 300, max = 700) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const buildScheduleFromDefaults = (barberId, date) => {
  const defaults = getCollection('barberDefaults')
  const found = defaults.find((item) => item.barberId === barberId)
  if (!found) {
    return {
      barberId,
      date,
      start: '10:00',
      end: '19:00',
      dayOff: false,
      breaks: []
    }
  }
  return {
    barberId,
    date,
    start: found.defaultStart,
    end: found.defaultEnd,
    dayOff: found.defaultDayOff,
    breaks: found.defaultBreaks || []
  }
}

export const fetchScheduleForDate = async ({ barberId, date }) => {
  await delay()
  const schedules = getCollection('schedules')
  const schedule = schedules.find(
    (item) => item.barberId === barberId && item.date === date
  )
  const fallback = buildScheduleFromDefaults(barberId, date)
  return { data: schedule || { ...fallback, barberId } }
}

export const updateScheduleForDate = async (payload) => {
  await delay()
  const updated = setItem(
    'schedules',
    payload,
    (item) => item.barberId === payload.barberId && item.date === payload.date
  )
  return { data: updated }
}

export const fetchBarberDefaults = async (barberId) => {
  await delay()
  const defaults = getCollection('barberDefaults')
  const found = defaults.find((item) => item.barberId === barberId)
  if (!found) {
    throw new Error('Defaults not found')
  }
  return { data: found }
}

export const updateBarberDefaults = async (payload) => {
  await delay()
  const updated = setItem(
    'barberDefaults',
    payload,
    (item) => item.barberId === payload.barberId
  )
  return { data: updated }
}
