import {
  generateId,
  getCollection,
  getCurrentUser,
  setCollection,
  setCurrentUser
} from '../../../shared/api/storage'

const delay = (min = 300, max = 700) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const fetchCurrentUser = async () => {
  await delay()
  return { data: getCurrentUser() }
}

export const registerOrLoginClient = async ({ email, firstName, lastName, phone }) => {
  await delay()
  if (!email || !firstName || !lastName || !phone) {
    throw new Error('All fields are required')
  }
  const users = getCollection('users')
  const existing = users.find((user) => user.email === email)
  let nextUser = existing

  if (!existing) {
    nextUser = {
      id: generateId('client'),
      role: 'client',
      email,
      firstName,
      lastName,
      phone
    }
    setCollection('users', [nextUser, ...users])
  } else {
    if (existing.role === 'barber') {
      throw new Error('This email belongs to a barber account')
    }
    nextUser = {
      ...existing,
      role: 'client',
      firstName,
      lastName,
      phone
    }
    setCollection(
      'users',
      users.map((user) => (user.id === existing.id ? nextUser : user))
    )
  }

  setCurrentUser(nextUser)
  return { data: nextUser }
}

export const loginBarberByEmail = async ({ email }) => {
  await delay()
  if (!email) {
    throw new Error('Email is required')
  }
  const users = getCollection('users')
  const barber = users.find((user) => user.role === 'barber' && user.email === email)
  if (!barber) {
    throw new Error('Barber account not found')
  }
  setCurrentUser(barber)
  return { data: barber }
}

export const logout = async () => {
  await delay()
  setCurrentUser(null)
  return { data: true }
}
