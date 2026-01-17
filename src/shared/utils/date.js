const pad = (value) => String(value).padStart(2, '0')

export const formatDate = (date) => {
  const value = date instanceof Date ? date : new Date(date)
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`
}

export const startOfWeek = (date) => {
  const value = date instanceof Date ? new Date(date) : new Date(date)
  const day = value.getDay() || 7
  if (day !== 1) {
    value.setDate(value.getDate() - (day - 1))
  }
  value.setHours(0, 0, 0, 0)
  return value
}

export const addDays = (date, amount) => {
  const value = date instanceof Date ? new Date(date) : new Date(date)
  value.setDate(value.getDate() + amount)
  return value
}

export const getToday = () => formatDate(new Date())
