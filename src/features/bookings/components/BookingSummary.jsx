import Card from '../../../shared/ui/Card'

export default function BookingSummary({ service, barber, date, time }) {
  if (!service || !barber || !date || !time) {
    return null
  }

  return (
    <Card className="stack">
      <h3>Booking summary</h3>
      <p className="muted">Service: {service.title}</p>
      <p className="muted">
        Barber: {barber.firstName} {barber.lastName}
      </p>
      <p className="muted">
        Date: {date} at {time}
      </p>
    </Card>
  )
}
