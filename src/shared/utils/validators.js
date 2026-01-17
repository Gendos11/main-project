export const isValidEmail = (value) => {
  if (!value) {
    return false
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export const isValidPhone = (value) => {
  if (!value) {
    return false
  }
  return /^\+?[0-9\s-]{7,}$/.test(value.trim())
}
