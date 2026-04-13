import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
} from 'react'
import { STORAGE_KEYS, defaultFlights, BOOKING_STATUS } from '../data/seed'
import { useAuth } from './AuthContext'

const DataContext = createContext(null)

function loadFlights() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.flights)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore */
  }
  localStorage.setItem(STORAGE_KEYS.flights, JSON.stringify(defaultFlights))
  return [...defaultFlights]
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookings)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore */
  }
  return []
}

export function DataProvider({ children }) {
  const { user } = useAuth()
  const [flights, setFlights] = useState(loadFlights)
  const [bookings, setBookings] = useState(loadBookings)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.flights, JSON.stringify(flights))
  }, [flights])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings))
  }, [bookings])

  const getBookedSeatsForFlight = useCallback(
    (flightId) => {
      const taken = new Set()
      bookings.forEach((b) => {
        if (b.flightId !== flightId) return
        if (b.status === BOOKING_STATUS.CANCELLED) return
        ;(b.seats || []).forEach((s) => taken.add(s))
      })
      return taken
    },
    [bookings]
  )

  const addBooking = useCallback((payload) => {
    const id = `b_${Date.now()}`
    const row = {
      id,
      ...payload,
      status: BOOKING_STATUS.PENDING,
      createdAt: new Date().toISOString(),
    }
    setBookings((prev) => [...prev, row])
    return id
  }, [])

  const cancelBooking = useCallback((bookingId, requestUserId) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b
        if (b.userId !== requestUserId) return b
        return { ...b, status: BOOKING_STATUS.CANCELLED }
      })
    )
  }, [])

  const updateBookingStatus = useCallback((bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    )
  }, [])

  const addFlight = useCallback((flight) => {
    const id = `f_${Date.now()}`
    setFlights((prev) => [...prev, { ...flight, id }])
  }, [])

  const updateFlight = useCallback((id, updates) => {
    setFlights((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)))
  }, [])

  const deleteFlight = useCallback((id) => {
    setFlights((prev) => prev.filter((f) => f.id !== id))
    setBookings((prev) =>
      prev.map((b) =>
        b.flightId === id ? { ...b, status: BOOKING_STATUS.CANCELLED } : b
      )
    )
  }, [])

  const myBookings = useMemo(() => {
    if (!user) return []
    return bookings.filter((b) => b.userId === user.id)
  }, [bookings, user])

  const value = useMemo(
    () => ({
      flights,
      setFlights,
      bookings,
      myBookings,
      getBookedSeatsForFlight,
      addBooking,
      cancelBooking,
      updateBookingStatus,
      addFlight,
      updateFlight,
      deleteFlight,
      BOOKING_STATUS,
    }),
    [
      flights,
      bookings,
      myBookings,
      getBookedSeatsForFlight,
      addBooking,
      cancelBooking,
      updateBookingStatus,
      addFlight,
      updateFlight,
      deleteFlight,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- context module pattern
export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
