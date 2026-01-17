import { generateId, getCollection, removeItem, setCollection, updateItem } from './storage'

const delay = (min = 300, max = 700) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const get = async (resource, predicate) => {
  await delay()
  const items = getCollection(resource)
  if (!predicate) {
    return { data: items }
  }
  const filtered = items.filter(predicate)
  return { data: filtered }
}

export const post = async (resource, payload) => {
  await delay()
  const items = getCollection(resource)
  const newItem = { id: generateId(resource), ...payload }
  setCollection(resource, [newItem, ...items])
  return { data: newItem }
}

export const patch = async (resource, id, payload) => {
  await delay()
  const updated = updateItem(resource, id, payload)
  if (!updated) {
    throw new Error('Not found')
  }
  return { data: updated }
}

export const remove = async (resource, id) => {
  await delay()
  return { data: removeItem(resource, id) }
}
