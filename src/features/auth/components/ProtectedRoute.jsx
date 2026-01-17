import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../../../app/hooks'

export default function ProtectedRoute({ role, children }) {
  const currentUser = useAppSelector((state) => state.auth.currentUser)

  if (!currentUser || (role && currentUser.role !== role)) {
    return <Navigate to="/auth" replace />
  }

  return children
}
