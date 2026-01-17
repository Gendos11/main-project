import Input from '../../../shared/ui/Input'
import Select from '../../../shared/ui/Select'

export default function BarberSearch({
  services,
  searchQuery,
  serviceFilterId,
  onSearchChange,
  onFilterChange
}) {
  const serviceOptions = [
    { value: '', label: 'All services' },
    ...services.map((service) => ({ value: service.id, label: service.title }))
  ]

  return (
    <div className="filters">
      <Input
        id="barberSearch"
        label="Search"
        placeholder="Search by name"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <Select
        id="serviceFilter"
        label="Filter by service"
        value={serviceFilterId}
        onChange={(event) => onFilterChange(event.target.value)}
        options={serviceOptions}
      />
    </div>
  )
}
