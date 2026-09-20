import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'

const Loginroute = ({ children, roles }) => {
  const { user, role, loading } = useContext(AuthContext)

  if (loading) return <div>Loading...</div>
  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(role)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default Loginroute
