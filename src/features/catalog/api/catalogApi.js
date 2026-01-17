import { get } from '../../../shared/api/baseApi'

export const fetchServices = () => get('services')
export const fetchBarbers = () => get('barbers')
