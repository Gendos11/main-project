import ServiceCard from './ServiceCard'

export default function ServicesGrid({ services, onBook }) {
  return (
    <div className="grid">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} onBook={onBook} />
      ))}
    </div>
  )
}
