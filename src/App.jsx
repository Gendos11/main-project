import { NavLink } from 'react-router-dom'
import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { fetchCurrentUser, logout } from './features/auth/model/authSlice'
import ToggleTheme from './shared/ui/ToggleTheme'
import Button from './shared/ui/Button'

const navLinkClass = ({ isActive }) =>
  isActive ? 'nav__link nav__link--active' : 'nav__link'

function App() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const theme = useAppSelector((state) => state.theme.current)

  useEffect(() => {
    dispatch(fetchCurrentUser())
  }, [dispatch])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="brand">BarberBook</p>
          <p className="brand__subtitle">EasyWeek-style booking</p>
        </div>
        <nav className="nav">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            Services
          </NavLink>
          <NavLink to="/booking" className={navLinkClass}>
            Book
          </NavLink>
          {currentUser?.role === 'client' && (
            <NavLink to="/client/bookings" className={navLinkClass}>
              My bookings
            </NavLink>
          )}
          {currentUser?.role === 'barber' && (
            <>
              <NavLink to="/barber/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/barber/schedule" className={navLinkClass}>
                Schedule
              </NavLink>
              <NavLink to="/barber/profile" className={navLinkClass}>
                Profile
              </NavLink>
            </>
          )}
        </nav>
        <div className="header__right">
          <ToggleTheme />
          {currentUser ? (
            <Button variant="ghost" onClick={() => dispatch(logout())}>
              Sign out
            </Button>
          ) : (
            <NavLink to="/auth" className="button button--ghost">
              Sign in
            </NavLink>
          )}
        </div>
      </header>
      <main className="main">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
