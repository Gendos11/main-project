import Button from '../../../shared/ui/Button'
import Input from '../../../shared/ui/Input'

export default function BreaksEditor({ breaks = [], onChange }) {
  const handleUpdate = (index, field, value) => {
    const next = breaks.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    )
    onChange(next)
  }

  const handleRemove = (index) => {
    onChange(breaks.filter((_, idx) => idx !== index))
  }

  const handleAdd = () => {
    onChange([...breaks, { start: '13:00', end: '14:00' }])
  }

  return (
    <div className="stack">
      {breaks.map((item, index) => (
        <div key={`${item.start}-${index}`} className="card card--muted">
          <div className="filters">
            <Input
              id={`break-start-${index}`}
              type="time"
              label="Break start"
              value={item.start}
              onChange={(event) => handleUpdate(index, 'start', event.target.value)}
            />
            <Input
              id={`break-end-${index}`}
              type="time"
              label="Break end"
              value={item.end}
              onChange={(event) => handleUpdate(index, 'end', event.target.value)}
            />
          </div>
          <Button variant="ghost" onClick={() => handleRemove(index)}>
            Remove break
          </Button>
        </div>
      ))}
      <Button variant="ghost" onClick={handleAdd}>
        Add break
      </Button>
    </div>
  )
}
