import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchServices } from '../features/catalog/model/servicesSlice'
import { fetchBarbers } from '../features/catalog/model/barbersSlice'
import { cancelMyBooking, fetchMyBookings } from '../features/bookings/model/bookingsSlice'
import MyBookingsList from '../features/bookings/components/MyBookingsList'
import Loader from '../shared/ui/Loader'

export default function MyBookingsPage() {
  const dispatch = useAppDispatch()
  const services = useAppSelector((state) => state.services.items)
  const barbers = useAppSelector((state) => state.barbers.items)
  const { myBookings, status, error } = useAppSelector((state) => state.bookings)
  const currentUser = useAppSelector((state) => state.auth.currentUser)

  useEffect(() => {
    dispatch(fetchServices())
    dispatch(fetchBarbers())
    if (currentUser?.id) {
      dispatch(fetchMyBookings(currentUser.id))
    }
  }, [dispatch, currentUser])

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>My bookings</h1>
          <p className="muted">Manage upcoming visits.</p>
        </div>
      </div>
      {status === 'loading' && <Loader label="Loading bookings..." />}
      {error && <p className="field__error">{error}</p>}
      <MyBookingsList
        bookings={myBookings}
        services={services}
        barbers={barbers}
        onCancel={(bookingId) => dispatch(cancelMyBooking(bookingId))}
      />
    </section>
  )
}
