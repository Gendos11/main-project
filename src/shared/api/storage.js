const STORAGE_KEY = 'barberbook_db'
const SESSION_KEY = 'barberbook_session'

const pad = (value) => String(value).padStart(2, '0')

const formatDate = (date) => {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const today = new Date()
const tomorrow = new Date()
tomorrow.setDate(today.getDate() + 1)

const defaultData = {
  services: [
    { id: 'srv-1', title: 'Haircut', durationMin: 45, price: 25 },
    { id: 'srv-2', title: 'Beard Trim', durationMin: 30, price: 15 },
    { id: 'srv-3', title: 'Combo Cut + Beard', durationMin: 60, price: 35 },
    { id: 'srv-4', title: 'Kids Cut', durationMin: 30, price: 12 },
    { id: 'srv-5', title: 'Styling', durationMin: 20, price: 10 }
  ],
  barbers: [
    {
      id: 'bar-1',
      firstName: 'Maksym',
      lastName: 'Volkov',
      serviceIds: ['srv-1', 'srv-2', 'srv-3']
    },
    {
      id: 'bar-2',
      firstName: 'Iryna',
      lastName: 'Sokolova',
      serviceIds: ['srv-1', 'srv-4', 'srv-5']
    },
    {
      id: 'bar-3',
      firstName: 'Denys',
      lastName: 'Koval',
      serviceIds: ['srv-2', 'srv-3', 'srv-5']
    }
  ],
  users: [
    {
      id: 'usr-1',
      role: 'barber',
      email: 'barber1@mail.com',
      firstName: 'Maksym',
      lastName: 'Volkov',
      phone: '111-111-1111',
      barberId: 'bar-1'
    },
    {
      id: 'usr-2',
      role: 'barber',
      email: 'barber2@mail.com',
      firstName: 'Iryna',
      lastName: 'Sokolova',
      phone: '222-222-2222',
      barberId: 'bar-2'
    },
    {
      id: 'usr-3',
      role: 'barber',
      email: 'barber3@mail.com',
      firstName: 'Denys',
      lastName: 'Koval',
      phone: '333-333-3333',
      barberId: 'bar-3'
    },
    {
      id: 'client-demo',
      role: 'client',
      email: 'client@mail.com',
      firstName: 'Demo',
      lastName: 'Client',
      phone: '+1 555 100 2000'
    }
  ],
  barberDefaults: [
    {
      barberId: 'bar-1',
      defaultStart: '10:00',
      defaultEnd: '19:00',
      defaultDayOff: false,
      defaultBreaks: [{ start: '14:00', end: '15:00' }]
    },
    {
      barberId: 'bar-2',
      defaultStart: '10:00',
      defaultEnd: '19:00',
      defaultDayOff: false,
      defaultBreaks: [{ start: '14:00', end: '15:00' }]
    },
    {
      barberId: 'bar-3',
      defaultStart: '10:00',
      defaultEnd: '19:00',
      defaultDayOff: false,
      defaultBreaks: [{ start: '14:00', end: '15:00' }]
    }
  ],
  schedules: [],
  bookings: [
    {
      id: 'book-1',
      clientId: 'client-demo',
      clientName: 'Demo Client',
      clientPhone: '+1 555 100 2000',
      barberId: 'bar-1',
      serviceId: 'srv-1',
      date: formatDate(today),
      time: '11:00',
      status: 'confirmed',
      createdAt: Date.now() - 1000 * 60 * 60
    },
    {
      id: 'book-2',
      clientId: 'client-demo',
      clientName: 'Demo Client',
      clientPhone: '+1 555 100 2000',
      barberId: 'bar-2',
      serviceId: 'srv-2',
      date: formatDate(tomorrow),
      time: '16:00',
      status: 'pending',
      createdAt: Date.now() - 1000 * 60 * 30
    }
  ]
}

const readStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData))
      return { ...defaultData }
    }
    const parsed = JSON.parse(raw)
    const isValid =
      parsed &&
      Array.isArray(parsed.services) &&
      Array.isArray(parsed.barbers) &&
      Array.isArray(parsed.users) &&
      Array.isArray(parsed.bookings)
    if (!isValid) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData))
      return { ...defaultData }
    }
    return parsed
  } catch (error) {
    return { ...defaultData }
  }
}

const writeStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    // Ignore storage write errors in demo mode.
  }
}

export const getCollection = (key) => {
  const data = readStorage()
  return Array.isArray(data[key]) ? [...data[key]] : []
}

export const setCollection = (key, items) => {
  const data = readStorage()
  data[key] = items
  writeStorage(data)
}

export const updateItem = (key, id, updates) => {
  const items = getCollection(key)
  const index = items.findIndex((item) => item.id === id)
  if (index === -1) {
    return null
  }
  const updated = { ...items[index], ...updates }
  items[index] = updated
  setCollection(key, items)
  return updated
}

export const setItem = (key, payload, predicate) => {
  const items = getCollection(key)
  const index = items.findIndex(predicate)
  if (index === -1) {
    setCollection(key, [payload, ...items])
    return payload
  }
  const updated = { ...items[index], ...payload }
  items[index] = updated
  setCollection(key, items)
  return updated
}

export const removeItem = (key, id) => {
  const items = getCollection(key)
  const nextItems = items.filter((item) => item.id !== id)
  setCollection(key, nextItems)
  return { id }
}

export const generateId = (prefix) => `${prefix}-${Date.now()}`

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (error) {
    return null
  }
}

export const setCurrentUser = (user) => {
  try {
    if (!user) {
      localStorage.removeItem(SESSION_KEY)
      return
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } catch (error) {
    // Ignore storage write errors in demo mode.
  }
}
