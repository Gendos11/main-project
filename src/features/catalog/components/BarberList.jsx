import Card from '../../../shared/ui/Card'

export default function BarberList({ barbers, selectedId, onSelect }) {
  if (!barbers.length) {
    return <p className="muted">No barbers match the filters.</p>
  }

  return (
    <div className="grid">
      {barbers.map((barber) => {
        const isActive = barber.id === selectedId
        return (
          <Card key={barber.id} className={isActive ? 'card--active' : ''}>
            <div className="stack">
              <div>
                <h3>
                  {barber.firstName} {barber.lastName}
                </h3>
                <p className="muted">Barber</p>
              </div>
              <button
                type="button"
                className={`button ${isActive ? 'button--primary' : 'button--ghost'}`}
                onClick={() => onSelect(barber.id)}
              >
                {isActive ? 'Selected' : 'Choose'}
              </button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
