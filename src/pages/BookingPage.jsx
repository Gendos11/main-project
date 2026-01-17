import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchServices } from '../features/catalog/model/servicesSlice'
import {
  fetchBarbers,
  setSearchQuery,
  setServiceFilterId
} from '../features/catalog/model/barbersSlice'
import {
  clearBookingState,
  createBooking,
  fetchAvailableSlots,
  fetchWeekAvailability,
  setSelectedBarberId,
  setSelectedDate,
  setSelectedServiceId,
  setSelectedSlot,
  setSelectedWeekStart
} from '../features/bookings/model/bookingsSlice'
import WeekCalendar from '../features/bookings/components/WeekCalendar'
import SlotsGrid from '../features/bookings/components/SlotsGrid'
import BookingSummary from '../features/bookings/components/BookingSummary'
import BarberSearch from '../features/catalog/components/BarberSearch'
import BarberList from '../features/catalog/components/BarberList'
import AuthForm from '../features/auth/components/AuthForm'
import { registerOrLoginClient } from '../features/auth/model/authSlice'
import Select from '../shared/ui/Select'
import Loader from '../shared/ui/Loader'
import Toast from '../shared/ui/Toast'

export default function BookingPage() {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const [toast, setToast] = useState('')

  const servicesState = useAppSelector((state) => state.services)
  const barbersState = useAppSelector((state) => state.barbers)
  const bookingsState = useAppSelector((state) => state.bookings)
  const authState = useAppSelector((state) => state.auth)

  const { items: services, status: servicesStatus, error: servicesError } = servicesState
  const {
    items: barbers,
    status: barbersStatus,
    error: barbersError,
    searchQuery,
    serviceFilterId
  } = barbersState
  const {
    availableSlots,
    weekAvailability,
    status: bookingStatus,
    error: bookingError,
    selectedServiceId,
    selectedBarberId,
    selectedDate,
    selectedWeekStart,
    selectedSlot
  } = bookingsState

  const currentUser = authState.currentUser
  const isClient = currentUser?.role === 'client'

  useEffect(() => {
    if (servicesStatus === 'idle') {
      dispatch(fetchServices())
    }
  }, [dispatch, servicesStatus])

  useEffect(() => {
    if (!toast) {
      return undefined
    }
    const timer = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    dispatch(fetchBarbers())
    return () => dispatch(clearBookingState())
  }, [dispatch])

  useEffect(() => {
    const serviceFromQuery = searchParams.get('serviceId')
    if (serviceFromQuery) {
      dispatch(setSelectedServiceId(serviceFromQuery))
      dispatch(setServiceFilterId(serviceFromQuery))
    }
  }, [dispatch, searchParams])

  useEffect(() => {
    if (!selectedServiceId && services.length) {
      dispatch(setSelectedServiceId(services[0].id))
      dispatch(setServiceFilterId(services[0].id))
    }
  }, [dispatch, selectedServiceId, services])

  useEffect(() => {
    if (selectedServiceId) {
      dispatch(setServiceFilterId(selectedServiceId))
    }
  }, [dispatch, selectedServiceId])

  useEffect(() => {
    if (selectedServiceId && selectedBarberId) {
      dispatch(
        fetchWeekAvailability({
          barberId: selectedBarberId,
          serviceId: selectedServiceId,
          weekStart: selectedWeekStart
        })
      )
    }
  }, [dispatch, selectedBarberId, selectedServiceId, selectedWeekStart])

  useEffect(() => {
    if (selectedServiceId && selectedBarberId && selectedDate) {
      dispatch(
        fetchAvailableSlots({
          barberId: selectedBarberId,
          serviceId: selectedServiceId,
          date: selectedDate
        })
      )
    }
  }, [dispatch, selectedBarberId, selectedDate, selectedServiceId])

  const filteredBarbers = useMemo(() => {
    return barbers.filter((barber) => {
      const matchesService = serviceFilterId
        ? barber.serviceIds?.includes?.(serviceFilterId)
        : true
      const fullName = `${barber.firstName} ${barber.lastName}`.toLowerCase()
      const matchesQuery = searchQuery
        ? fullName.includes(searchQuery.toLowerCase())
        : true
      return matchesService && matchesQuery
    })
  }, [barbers, searchQuery, serviceFilterId])

  useEffect(() => {
    if (!filteredBarbers.length) {
      dispatch(setSelectedBarberId(''))
      return
    }
    const stillValid = filteredBarbers.some((barber) => barber.id === selectedBarberId)
    if (!selectedBarberId || !stillValid) {
      dispatch(setSelectedBarberId(filteredBarbers[0].id))
    }
  }, [dispatch, filteredBarbers, selectedBarberId])

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: `${service.title} (${service.durationMin} min)`
  }))

  const selectedService = services.find((service) => service.id === selectedServiceId)
  const selectedBarber = barbers.find((barber) => barber.id === selectedBarberId)

  const handleBook = async () => {
    if (!currentUser || !selectedServiceId || !selectedBarberId || !selectedSlot) {
      return
    }
    const result = await dispatch(
      createBooking({
        clientId: currentUser.id,
        clientName: `${currentUser.firstName} ${currentUser.lastName}`,
        clientPhone: currentUser.phone,
        barberId: selectedBarberId,
        serviceId: selectedServiceId,
        date: selectedDate,
        time: selectedSlot
      })
    )
    if (!result.error) {
      setToast('Booking created successfully.')
      dispatch(setSelectedSlot(''))
      dispatch(
        fetchAvailableSlots({
          barberId: selectedBarberId,
          serviceId: selectedServiceId,
          date: selectedDate
        })
      )
      dispatch(
        fetchWeekAvailability({
          barberId: selectedBarberId,
          serviceId: selectedServiceId,
          weekStart: selectedWeekStart
        })
      )
    }
  }

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Book a visit</h1>
          <p className="muted">Follow the steps to confirm a slot.</p>
        </div>
      </div>

      <div className="card stack">
        <h2>1. Choose a service</h2>
        {servicesStatus === 'loading' && <Loader label="Loading services..." />}
        {servicesError && <p className="field__error">{servicesError}</p>}
        <Select
          id="serviceSelect"
          label="Service"
          value={selectedServiceId}
          onChange={(event) => dispatch(setSelectedServiceId(event.target.value))}
          options={serviceOptions}
          placeholder="Select service"
        />
      </div>

      <div className="card stack">
        <h2>2. Choose a barber</h2>
        {barbersStatus === 'loading' && <Loader label="Loading barbers..." />}
        {barbersError && <p className="field__error">{barbersError}</p>}
        <BarberSearch
          services={services}
          searchQuery={searchQuery}
          serviceFilterId={serviceFilterId}
          onSearchChange={(value) => dispatch(setSearchQuery(value))}
          onFilterChange={(value) => {
            dispatch(setServiceFilterId(value))
            if (value) {
              dispatch(setSelectedServiceId(value))
            }
          }}
        />
        <BarberList
          barbers={filteredBarbers}
          selectedId={selectedBarberId}
          onSelect={(id) => dispatch(setSelectedBarberId(id))}
        />
      </div>

      <div className="card stack">
        <h2>3. Pick a week and day</h2>
        <WeekCalendar
          weekStart={selectedWeekStart}
          selectedDate={selectedDate}
          onWeekChange={(value) => {
            dispatch(setSelectedWeekStart(value))
            dispatch(setSelectedDate(value))
          }}
          onDateSelect={(value) => dispatch(setSelectedDate(value))}
          weekAvailability={weekAvailability}
        />
      </div>

      <div className="card stack">
        <h2>4. Pick a time</h2>
        {bookingStatus === 'loading' && <Loader label="Loading slots..." />}
        {bookingError && <p className="field__error">{bookingError}</p>}
        <SlotsGrid
          slots={availableSlots}
          selectedSlot={selectedSlot}
          onSelect={(value) => dispatch(setSelectedSlot(value))}
        />
      </div>

      <div className="card stack">
        <h2>5. Confirm</h2>
        <BookingSummary
          service={selectedService}
          barber={selectedBarber}
          date={selectedDate}
          time={selectedSlot}
        />
        {!isClient && (
          <div className="stack">
            <p className="muted">Log in or register to complete the booking.</p>
            <AuthForm
              status={authState.status}
              error={authState.error}
              onSubmit={(payload) => dispatch(registerOrLoginClient(payload))}
            />
          </div>
        )}
        {isClient && (
          <button
            type="button"
            className="button button--primary"
            onClick={handleBook}
            disabled={!selectedSlot || bookingStatus === 'loading'}
          >
            {bookingStatus === 'loading' ? 'Booking...' : 'Confirm booking'}
          </button>
        )}
      </div>

      <Toast message={toast} onClose={() => setToast('')} />
    </section>
  )
}
