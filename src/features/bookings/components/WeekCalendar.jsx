import Button from '../../../shared/ui/Button'
import { addDays, formatDate, startOfWeek } from '../../../shared/utils/date'

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function WeekCalendar({
  weekStart,
  selectedDate,
  onWeekChange,
  onDateSelect,
  weekAvailability = {},
  badgeLabel = 'Free slots'
}) {
  const start = startOfWeek(weekStart)
  const days = weekDays.map((label, index) => {
    const date = formatDate(addDays(start, index))
    return {
      label,
      date,
      available: weekAvailability[date] ?? 0
    }
  })

  const handlePrev = () => {
    const nextStart = formatDate(addDays(start, -7))
    onWeekChange(nextStart)
  }

  const handleNext = () => {
    const nextStart = formatDate(addDays(start, 7))
    onWeekChange(nextStart)
  }

  return (
    <div className="week">
      <div className="week__controls">
        <Button variant="ghost" onClick={handlePrev}>
          Prev week
        </Button>
        <p className="muted">Week of {formatDate(start)}</p>
        <Button variant="ghost" onClick={handleNext}>
          Next week
        </Button>
      </div>
      <div className="week__days">
        {days.map((day) => (
          <button
            key={day.date}
            type="button"
            className={`week__day${day.date === selectedDate ? ' week__day--active' : ''}`}
            onClick={() => onDateSelect(day.date)}
          >
            <strong>{day.label}</strong>
            <span className="week__badge">{day.date}</span>
            <span className="week__badge">{badgeLabel}: {day.available}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
