import { useEffect, useState } from 'react'
import Button from '../../../shared/ui/Button'
import Input from '../../../shared/ui/Input'
import BreaksEditor from './BreaksEditor'

export default function ScheduleEditor({ schedule, onSave }) {
  const [formState, setFormState] = useState(schedule)

  useEffect(() => {
    setFormState(schedule)
  }, [schedule])

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave(formState)
  }

  if (!formState) {
    return null
  }

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <div className="filters">
        <Input
          id="start"
          type="time"
          label="Start"
          value={formState.start}
          onChange={(event) => handleChange('start', event.target.value)}
          disabled={formState.dayOff}
        />
        <Input
          id="end"
          type="time"
          label="End"
          value={formState.end}
          onChange={(event) => handleChange('end', event.target.value)}
          disabled={formState.dayOff}
        />
        <label className="field">
          <span className="field__label">Day off</span>
          <input
            type="checkbox"
            checked={formState.dayOff}
            onChange={(event) => handleChange('dayOff', event.target.checked)}
          />
        </label>
      </div>

      {!formState.dayOff && (
        <div className="stack">
          <h3>Breaks</h3>
          <BreaksEditor
            breaks={formState.breaks || []}
            onChange={(breaks) => handleChange('breaks', breaks)}
          />
        </div>
      )}

      <Button type="submit" variant="primary">
        Save schedule
      </Button>
    </form>
  )
}
