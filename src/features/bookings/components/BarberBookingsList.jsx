import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'

export default function BarberBookingsList({ bookings, services, onStatusChange }) {
  if (!bookings.length) {
    return <p className="muted">No bookings for this day.</p>
  }

  const servicesMap = Object.fromEntries(services.map((item) => [item.id, item]))

  return (
    <div className="stack">
      {bookings.map((booking) => {
        const service = servicesMap[booking.serviceId]
        return (
          <Card key={booking.id} className="booking-card">
            <div>
              <h3>
                {booking.time} · {service?.title || 'Service'}
              </h3>
              <p className="muted">
                {booking.clientName || 'Client'} · {booking.clientPhone || ''}
              </p>
            </div>
            <div className="booking-card__meta">
              <span className={`status status--${booking.status}`}>
                {booking.status}
              </span>
            </div>
            <div className="filters">
              <Button
                variant="ghost"
                onClick={() => onStatusChange(booking.id, 'confirmed')}
              >
                Confirm
              </Button>
              <Button
                variant="ghost"
                onClick={() => onStatusChange(booking.id, 'cancelled')}
              >
                Cancel
              </Button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
