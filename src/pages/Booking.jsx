import { useAuth } from '../context/AuthContext'
import MyBookings from './passenger/MyBookings'
import BookingManagement from './employee/BookingManagement'
import AllBookings from './admin/AllBookings'

export default function Booking() {
  const { user } = useAuth()
  if (!user) return null
  if (user.role === 'passenger') return <MyBookings />
  if (user.role === 'employee') return <BookingManagement />
  return <AllBookings />
}
