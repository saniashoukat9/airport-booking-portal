import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import FlightSearch from './passenger/FlightSearch'
import FlightManagement from './admin/FlightManagement'

export default function Flights() {
  const { user } = useAuth()
  if (!user) return null
  if (user.role === 'employee') return <Navigate to="/dashboard" replace />
  if (user.role === 'admin') return <FlightManagement />
  return <FlightSearch />
}
