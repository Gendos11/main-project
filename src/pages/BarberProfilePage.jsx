import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  fetchBarberDefaults,
  updateBarberDefaults
} from '../features/schedules/model/barberDefaultsSlice'
import BreaksEditor from '../features/schedules/components/BreaksEditor'
import Button from '../shared/ui/Button'
import Input from '../shared/ui/Input'
import Loader from '../shared/ui/Loader'

export default function BarberProfilePage() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const { items, status, error } = useAppSelector((state) => state.barberDefaults)
  const [formState, setFormState] = useState(null)

  useEffect(() => {
    if (currentUser?.barberId) {
      dispatch(fetchBarberDefaults(currentUser.barberId))
    }
  }, [dispatch, currentUser])

  useEffect(() => {
    if (items[0]) {
      setFormState(items[0])
    }
  }, [items])

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    if (formState) {
      dispatch(updateBarberDefaults(formState))
    }
  }

  if (status === 'loading' && !formState) {
    return <Loader label="Loading profile..." />
  }

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Barber profile</h1>
          <p className="muted">Update default schedule and breaks.</p>
        </div>
      </div>

      <div className="card stack">
        <h2>Profile</h2>
        <p className="muted">
          {currentUser?.firstName} {currentUser?.lastName}
        </p>
        <p className="muted">{currentUser?.email}</p>
        <div className="filters">
          <NavLink to="/barber/dashboard" className="button button--ghost">
            Dashboard
          </NavLink>
          <NavLink to="/barber/schedule" className="button button--ghost">
            Schedule
          </NavLink>
        </div>
      </div>

      {error && <p className="field__error">{error}</p>}

      {formState && (
        <div className="card stack">
          <h2>Default schedule</h2>
          <div className="filters">
            <Input
              id="defaultStart"
              type="time"
              label="Default start"
              value={formState.defaultStart}
              onChange={(event) => handleChange('defaultStart', event.target.value)}
            />
            <Input
              id="defaultEnd"
              type="time"
              label="Default end"
              value={formState.defaultEnd}
              onChange={(event) => handleChange('defaultEnd', event.target.value)}
            />
            <label className="field">
              <span className="field__label">Day off</span>
              <input
                type="checkbox"
                checked={formState.defaultDayOff}
                onChange={(event) => handleChange('defaultDayOff', event.target.checked)}
              />
            </label>
          </div>
          <BreaksEditor
            breaks={formState.defaultBreaks || []}
            onChange={(breaks) => handleChange('defaultBreaks', breaks)}
          />
          <Button variant="primary" onClick={handleSave}>
            Save defaults
          </Button>
        </div>
      )}
    </section>
  )
}
