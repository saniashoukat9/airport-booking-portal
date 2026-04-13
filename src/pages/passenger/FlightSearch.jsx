import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { FiSearch } from 'react-icons/fi'
import { SeatSelector } from '../../components/SeatSelector'
import { PaginationControls } from '../../components/PaginationControls'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'

const PAGE_SIZE = 4

function sameDay(a, b) {
  if (!a || !b) return true
  const da = new Date(a)
  const db = new Date(b)
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  )
}

export default function FlightSearch() {
  const { user } = useAuth()
  const { flights, getBookedSeatsForFlight, addBooking } = useData()

  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [page, setPage] = useState(1)

  const [modalFlight, setModalFlight] = useState(null)
  const [passengerName, setPassengerName] = useState(user?.name || '')
  const [selectedSeats, setSelectedSeats] = useState([])
  const [formErrors, setFormErrors] = useState({})

  const filtered = useMemo(() => {
    return flights.filter((f) => {
      if (origin && !f.origin.toLowerCase().includes(origin.toLowerCase())) return false
      if (destination && !f.destination.toLowerCase().includes(destination.toLowerCase())) return false
      if (date && !sameDay(f.depart, date)) return false
      return true
    })
  }, [flights, origin, destination, date])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  const openBook = (flight) => {
    setModalFlight(flight)
    setPassengerName(user?.name || '')
    setSelectedSeats([])
    setFormErrors({})
  }

  const toggleSeat = (id) => {
    setSelectedSeats((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const validateBook = () => {
    const e = {}
    if (!passengerName.trim()) e.passengerName = 'Passenger name is required.'
    if (selectedSeats.length === 0) e.seats = 'Select at least one seat.'
    setFormErrors(e)
    return Object.keys(e).length === 0
  }

  const confirmBook = () => {
    if (!modalFlight || !validateBook()) return
    const booked = getBookedSeatsForFlight(modalFlight.id)
    const clash = selectedSeats.some((s) => booked.has(s))
    if (clash) {
      toast.error('One or more seats are no longer available.')
      return
    }
    addBooking({
      flightId: modalFlight.id,
      userId: user.id,
      passengerName: passengerName.trim(),
      seats: selectedSeats,
    })
    toast.success('Booking created! Check My bookings.')
    setModalFlight(null)
  }

  const origins = useMemo(
    () => [...new Set(flights.map((f) => f.origin))].sort(),
    [flights]
  )
  const dests = useMemo(
    () => [...new Set(flights.map((f) => f.destination))].sort(),
    [flights]
  )

  return (
    <div>
      <h1 className="h3 fw-semibold mb-1">Flights</h1>
      <p className="text-muted mb-4">Search schedules and book with interactive seat selection.</p>

      <div className="card border-0 shadow-sm portal-card mb-4">
        <div className="card-body p-3 p-md-4">
          <div className="row g-3 align-items-end">
            <div className="col-12 col-md-4">
              <label className="form-label small text-muted mb-1">From</label>
              <input
                className="form-control"
                list="origin-options"
                placeholder="City or airport"
                value={origin}
                onChange={(e) => {
                  setOrigin(e.target.value)
                  setPage(1)
                }}
              />
              <datalist id="origin-options">
                {origins.map((o) => (
                  <option key={o} value={o} />
                ))}
              </datalist>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label small text-muted mb-1">To</label>
              <input
                className="form-control"
                list="dest-options"
                placeholder="City or airport"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value)
                  setPage(1)
                }}
              />
              <datalist id="dest-options">
                {dests.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
            </div>
            <div className="col-12 col-md-3">
              <label className="form-label small text-muted mb-1">Departure date</label>
              <input
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value)
                  setPage(1)
                }}
              />
            </div>
            <div className="col-12 col-md-1 d-grid">
              <span className="form-label small text-muted mb-1 d-none d-md-block">&nbsp;</span>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setOrigin('')
                  setDestination('')
                  setDate('')
                  setPage(1)
                }}
              >
                <FiSearch className="d-md-none" />
                <span className="d-none d-md-inline">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        {slice.map((f) => (
          <div key={f.id} className="col-12">
            <div className="card border-0 shadow-sm portal-card portal-flight-card h-100">
              <div className="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="badge portal-badge text-uppercase">{f.flightNo}</span>
                    <span className="text-muted small">{f.aircraft}</span>
                  </div>
                  <p className="fw-semibold mb-1">
                    {f.origin} <i className="bi bi-arrow-right mx-1" /> {f.destination}
                  </p>
                  <p className="small text-muted mb-0">
                    Departs {new Date(f.depart).toLocaleString()} &middot; Arrives{' '}
                    {new Date(f.arrive).toLocaleString()}
                  </p>
                </div>
                <div className="text-md-end">
                  <p className="h5 fw-semibold mb-2">${f.price}</p>
                  <button type="button" className="btn portal-btn-primary btn-sm" onClick={() => openBook(f)}>
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-center py-5">No flights match your filters.</p>
      )}

      <PaginationControls
        page={safePage}
        pageSize={PAGE_SIZE}
        total={filtered.length}
        onPageChange={setPage}
      />

      {modalFlight && (
        <>
          <div
            className="portal-modal-backdrop"
            onClick={() => setModalFlight(null)}
            role="presentation"
            aria-hidden
          />
          <div
            className="modal show d-block portal-modal"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-0">
                  <div>
                    <h2 className="h5 modal-title">Book {modalFlight.flightNo}</h2>
                    <p className="small text-muted mb-0">
                      {modalFlight.origin} → {modalFlight.destination}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setModalFlight(null)}
                  />
                </div>
                <div className="modal-body pt-0">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="bk-name">
                      Passenger name
                    </label>
                    <input
                      id="bk-name"
                      className={`form-control ${formErrors.passengerName ? 'is-invalid' : ''}`}
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                    />
                    {formErrors.passengerName && (
                      <div className="invalid-feedback">{formErrors.passengerName}</div>
                    )}
                  </div>
                  <SeatSelector
                    booked={getBookedSeatsForFlight(modalFlight.id)}
                    selected={selectedSeats}
                    onToggle={toggleSeat}
                    maxSelectable={4}
                  />
                  {formErrors.seats && <p className="text-danger small mt-2 mb-0">{formErrors.seats}</p>}
                  <p className="small text-muted mt-3 mb-0">
                    {selectedSeats.length > 0 ? (
                      <>
                        Total: <strong>${(modalFlight.price * selectedSeats.length).toLocaleString()}</strong>{' '}
                        (estimate)
                      </>
                    ) : (
                      'Select seats to see an estimated total.'
                    )}
                  </p>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setModalFlight(null)}>
                    Cancel
                  </button>
                  <button type="button" className="btn portal-btn-primary" onClick={confirmBook}>
                    Confirm booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
