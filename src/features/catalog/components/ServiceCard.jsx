import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'

export default function ServiceCard({ service, onBook }) {
  return (
    <Card className="stack">
      <div>
        <h3>{service.title}</h3>
        <p className="muted">
          {service.durationMin} min · ${service.price}
        </p>
      </div>
      <Button variant="primary" onClick={() => onBook(service)}>
        Book
      </Button>
    </Card>
  )
}
