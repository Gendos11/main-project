export default function SlotsGrid({ slots, selectedSlot, onSelect }) {
  if (!slots.length) {
    return <p className="muted">No available slots.</p>
  }

  return (
    <div className="slots">
      {slots.map((slot) => (
        <button
          key={slot.time}
          type="button"
          className={`slot${selectedSlot === slot.time ? ' slot--active' : ''}`}
          onClick={() => onSelect(slot.time)}
        >
          {slot.time}
        </button>
      ))}
    </div>
  )
}
