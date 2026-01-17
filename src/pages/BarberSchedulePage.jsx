import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import WeekCalendar from '../features/bookings/components/WeekCalendar'
import {
  fetchScheduleForDate,
  updateScheduleForDate
} from '../features/schedules/model/schedulesSlice'
import { formatDate, startOfWeek } from '../shared/utils/date'
import ScheduleEditor from '../features/schedules/components/ScheduleEditor'
import Loader from '../shared/ui/Loader'

export default function BarberSchedulePage() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const schedulesState = useAppSelector((state) => state.schedules)

  const [weekStart, setWeekStart] = useState(formatDate(startOfWeek(new Date())))
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()))

  useEffect(() => {
    if (currentUser?.barberId) {
      dispatch(fetchScheduleForDate({ barberId: currentUser.barberId, date: selectedDate }))
    }
  }, [dispatch, currentUser, selectedDate])

  const schedule = useMemo(() => {
    const item = schedulesState.items[selectedDate]
    if (!item || !currentUser?.barberId) {
      return null
    }
    return { ...item, barberId: currentUser.barberId, date: selectedDate }
  }, [currentUser, schedulesState.items, selectedDate])

  const handleSave = (payload) => {
    if (!currentUser?.barberId) {
      return
    }
    dispatch(updateScheduleForDate({ ...payload, barberId: currentUser.barberId }))
  }

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Schedule</h1>
          <p className="muted">Set working hours and breaks per day.</p>
        </div>
      </div>

      <div className="card stack">
        <WeekCalendar
          weekStart={weekStart}
          selectedDate={selectedDate}
          onWeekChange={(value) => {
            setWeekStart(value)
            setSelectedDate(value)
          }}
          onDateSelect={setSelectedDate}
          weekAvailability={{}}
          badgeLabel="Bookings"
        />
      </div>

      {schedulesState.status === 'loading' && <Loader label="Loading schedule..." />}
      {schedulesState.error && <p className="field__error">{schedulesState.error}</p>}

      {schedule && <ScheduleEditor schedule={schedule} onSave={handleSave} />}
    </section>
  )
}
