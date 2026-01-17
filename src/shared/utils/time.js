const pad = (value) => String(value).padStart(2, '0')

export const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export const minutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${pad(hours)}:${pad(mins)}`
}

export const addMinutes = (time, amount) => {
  return minutesToTime(timeToMinutes(time) + amount)
}

export const overlaps = (startA, endA, startB, endB) => {
  return startA < endB && endA > startB
}
