import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'

export default function MyBookingsList({ bookings, services, barbers, onCancel }) {
  if (!bookings.length) {
    return <p className="muted">No bookings yet.</p>
  }

  const servicesMap = Object.fromEntries(services.map((item) => [item.id, item]))
  const barbersMap = Object.fromEntries(barbers.map((item) => [item.id, item]))

  return (
    <div className="stack">
      {bookings.map((booking) => {
        const service = servicesMap[booking.serviceId]
        const barber = barbersMap[booking.barberId]
        return (
          <Card key={booking.id} className="booking-card">
            <div>
              <h3>{service?.title || 'Service'}</h3>
              <p className="muted">
                {barber ? `${barber.firstName} ${barber.lastName}` : 'Barber'}
              </p>
            </div>
            <div className="booking-card__meta">
              <span>{booking.date}</span>
              <span>{booking.time}</span>
              <span className={`status status--${booking.status}`}>
                {booking.status}
              </span>
            </div>
            {booking.status !== 'cancelled' && (
              <Button variant="ghost" onClick={() => onCancel(booking.id)}>
                Cancel
              </Button>
            )}
          </Card>
        )
      })}
    </div>
  )
}
