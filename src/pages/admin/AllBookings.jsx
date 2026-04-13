import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { PaginationControls } from '../../components/PaginationControls'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { BOOKING_STATUS } from '../../data/seed'

const PAGE_SIZE = 8

const options = [
  { value: BOOKING_STATUS.PENDING, label: 'Pending' },
  { value: BOOKING_STATUS.CONFIRMED, label: 'Confirmed' },
  { value: BOOKING_STATUS.CHECKED_IN, label: 'Checked in' },
  { value: BOOKING_STATUS.CANCELLED, label: 'Cancelled' },
]

export default function AllBookings() {
  const { users } = useAuth()
  const { flights, bookings, updateBookingStatus } = useData()
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)

  const userMap = useMemo(() => Object.fromEntries(users.map((u) => [u.id, u])), [users])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    let list = [...bookings]
    if (term) {
      list = list.filter((b) => {
        const f = flights.find((x) => x.id === b.flightId)
        const acc = userMap[b.userId]
        const hay = `${b.passengerName} ${acc?.email ?? ''} ${f?.flightNo ?? ''}`.toLowerCase()
        return hay.includes(term)
      })
    }
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [bookings, q, flights, userMap])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  const onStatus = (id, status) => {
    updateBookingStatus(id, status)
    toast.success('Status updated')
  }

  return (
    <div>
      <h1 className="h3 fw-semibold mb-1">Bookings</h1>
      <p className="text-muted mb-4">System-wide reservations and status controls.</p>

      <div className="card border-0 shadow-sm portal-card mb-3">
        <div className="card-body py-3">
          <input
            type="search"
            className="form-control"
            placeholder="Search passenger, email, or flight number…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setPage(1)
            }}
          />
        </div>
      </div>

      <div className="table-responsive portal-table-wrap rounded-3 shadow-sm border-0 bg-body">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Passenger</th>
              <th>Account</th>
              <th>Flight</th>
              <th>Seats</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((b) => {
              const f = flights.find((x) => x.id === b.flightId)
              const acc = userMap[b.userId]
              return (
                <tr key={b.id}>
                  <td>{b.passengerName}</td>
                  <td className="small">{acc?.email ?? '—'}</td>
                  <td>
                    <span className="fw-semibold">{f?.flightNo ?? '—'}</span>
                    <div className="small text-muted">
                      {f ? `${f.origin} → ${f.destination}` : ''}
                    </div>
                  </td>
                  <td>{(b.seats || []).join(', ') || '—'}</td>
                  <td style={{ minWidth: 160 }}>
                    <select
                      className="form-select form-select-sm"
                      value={b.status}
                      onChange={(e) => onStatus(b.id, e.target.value)}
                    >
                      {options.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-center py-5">No bookings found.</p>
      )}

      <PaginationControls
        page={safePage}
        pageSize={PAGE_SIZE}
        total={filtered.length}
        onPageChange={setPage}
      />
    </div>
  )
}
