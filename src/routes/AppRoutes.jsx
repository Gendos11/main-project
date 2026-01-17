import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../features/auth/components/ProtectedRoute'
import HomePage from '../pages/HomePage'
import ServicesPage from '../pages/ServicesPage'
import BookingPage from '../pages/BookingPage'
import MyBookingsPage from '../pages/MyBookingsPage'
import BarberDashboardPage from '../pages/BarberDashboardPage'
import BarberSchedulePage from '../pages/BarberSchedulePage'
import BarberProfilePage from '../pages/BarberProfilePage'
import AuthPage from '../pages/AuthPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/client/bookings"
        element={
          <ProtectedRoute role="client">
            <MyBookingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/barber/dashboard"
        element={
          <ProtectedRoute role="barber">
            <BarberDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/barber/schedule"
        element={
          <ProtectedRoute role="barber">
            <BarberSchedulePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/barber/profile"
        element={
          <ProtectedRoute role="barber">
            <BarberProfilePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
