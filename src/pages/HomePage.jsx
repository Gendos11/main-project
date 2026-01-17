import { NavLink } from 'react-router-dom'
import Button from '../shared/ui/Button'

export default function HomePage() {
  return (
    <section className="page">
      <div className="hero">
        <div>
          <p className="eyebrow">BarberBook</p>
          <h1>Book a barber with full week visibility.</h1>
          <p className="lead">
            A training frontend for a modern barbershop booking system with scheduling,
            availability, and role-based dashboards.
          </p>
          <div className="filters">
            <NavLink to="/booking">
              <Button variant="primary">Book now</Button>
            </NavLink>
            <NavLink to="/services" className="button button--ghost">
              View services
            </NavLink>
          </div>
        </div>
        <div className="hero__panel">
          <h3>Why this project</h3>
          <ul>
            <li>Redux Toolkit slices + async thunks</li>
            <li>Weekly calendar + slot generation</li>
            <li>Mock API with localStorage persistence</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
