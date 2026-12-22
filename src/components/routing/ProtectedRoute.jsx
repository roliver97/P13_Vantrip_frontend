import { Navigate, useLocation } from 'react-router-dom'
import { useAuthContext } from '../../hooks/useAuthContext'

export const ProtectedRoute = ({ children, adminsOnly = false }) => {
  const { user, token } = useAuthContext()
  const location = useLocation()

  if (!user || !token) {
    return (
      <Navigate
        to='/'
        replace
        state={{ openLogin: true, from: location.pathname }}
      />
    )
  }

  if (adminsOnly && user.role !== 'admin') {
    return (
      <Navigate
        to='/'
        replace
        state={{ showRoleAlert: true, from: location.pathname }}
      />
    )
  }

  return children
}
