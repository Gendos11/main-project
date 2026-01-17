import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchServices } from '../features/catalog/model/servicesSlice'
import ServicesGrid from '../features/catalog/components/ServicesGrid'
import Loader from '../shared/ui/Loader'

export default function ServicesPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { items, status, error } = useAppSelector((state) => state.services)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchServices())
    }
  }, [dispatch, status])

  const handleBook = (service) => {
    navigate(`/booking?serviceId=${service.id}`)
  }

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Services</h1>
          <p className="muted">Choose a service and book a slot.</p>
        </div>
      </div>
      {status === 'loading' && <Loader label="Loading services..." />}
      {error && <p className="field__error">{error}</p>}
      <ServicesGrid services={items} onBook={handleBook} />
    </section>
  )
}
