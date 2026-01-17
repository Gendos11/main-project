import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchServices } from '../features/catalog/model/servicesSlice'
import {
  fetchBarberBookings,
  updateBookingStatus
} from '../features/bookings/model/bookingsSlice'
import WeekCalendar from '../features/bookings/components/WeekCalendar'
import BarberBookingsList from '../features/bookings/components/BarberBookingsList'
import Loader from '../shared/ui/Loader'
import { formatDate, startOfWeek } from '../shared/utils/date'

export default function BarberDashboardPage() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const services = useAppSelector((state) => state.services.items)
  const { barberBookings, status, error } = useAppSelector((state) => state.bookings)

  const [weekStart, setWeekStart] = useState(formatDate(startOfWeek(new Date())))
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()))

  useEffect(() => {
    dispatch(fetchServices())
  }, [dispatch])

  useEffect(() => {
    if (currentUser?.barberId) {
      dispatch(fetchBarberBookings({ barberId: currentUser.barberId, weekStart }))
    }
  }, [dispatch, currentUser, weekStart])

  const bookingsForDay = useMemo(() => {
    return barberBookings
      .filter((booking) => booking.date === selectedDate)
      .sort((a, b) => a.time.localeCompare(b.time))
  }, [barberBookings, selectedDate])

  const weekAvailability = useMemo(() => {
    const map = {}
    barberBookings.forEach((booking) => {
      map[booking.date] = (map[booking.date] || 0) + 1
    })
    return map
  }, [barberBookings])

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Manage bookings for your chair.</p>
        </div>
      </div>

      <div className="card stack">
        <WeekCalendar
          weekStart={weekStart}
          selectedDate={selectedDate}
          onWeekChange={(value) => {
            setWeekStart(value)
            setSelectedDate(value)
          }}
          onDateSelect={setSelectedDate}
          weekAvailability={weekAvailability}
          badgeLabel="Bookings"
        />
      </div>

      {status === 'loading' && <Loader label="Loading bookings..." />}
      {error && <p className="field__error">{error}</p>}

      <BarberBookingsList
        bookings={bookingsForDay}
        services={services}
        onStatusChange={(bookingId, statusValue) =>
          dispatch(updateBookingStatus({ bookingId, status: statusValue }))
        }
      />
    </section>
  )
}
