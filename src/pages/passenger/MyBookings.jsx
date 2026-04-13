import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { FiXCircle } from 'react-icons/fi'
import { PaginationControls } from '../../components/PaginationControls'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { BOOKING_STATUS } from '../../data/seed'

const PAGE_SIZE = 5

const statusLabel = {
  [BOOKING_STATUS.PENDING]: 'Pending',
  [BOOKING_STATUS.CONFIRMED]: 'Confirmed',
  [BOOKING_STATUS.CHECKED_IN]: 'Checked in',
  [BOOKING_STATUS.CANCELLED]: 'Cancelled',
}

const statusBadgeClass = {
  [BOOKING_STATUS.PENDING]: 'status-badge-pending',
  [BOOKING_STATUS.CONFIRMED]: 'status-badge-confirmed',
  [BOOKING_STATUS.CHECKED_IN]: 'status-badge-confirmed',
  [BOOKING_STATUS.CANCELLED]: 'status-badge-cancelled',
}

export default function MyBookings() {
  const { user } = useAuth()
  const { flights, myBookings, cancelBooking } = useData()
  const [page, setPage] = useState(1)

  const sorted = useMemo(
    () => [...myBookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [myBookings]
  )

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return sorted.slice(start, start + PAGE_SIZE)
  }, [sorted, safePage])

  const onCancel = (bookingId) => {
    if (!window.confirm('Cancel this booking?')) return
    cancelBooking(bookingId, user.id)
    toast.info('Booking cancelled.')
  }

  return (
    <div>
      <h1 className="h3 fw-semibold mb-1">My bookings</h1>
      <p className="text-muted mb-4">View trip details and cancel when plans change.</p>

      <div className="table-responsive portal-table-wrap rounded-3 shadow-sm border-0 bg-body">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Passenger</th>
              <th>Flight</th>
              <th>Route</th>
              <th>Seats</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((b) => {
              const f = flights.find((x) => x.id === b.flightId)
              return (
                <tr key={b.id}>
                  <td>{b.passengerName}</td>
                  <td className="fw-semibold">{f?.flightNo ?? '—'}</td>
                  <td className="small">
                    {f ? (
                      <>
                        {f.origin} <span className="text-muted">→</span> {f.destination}
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{(b.seats || []).join(', ') || '—'}</td>
                  <td>
                    <span className={`badge portal-badge-soft text-capitalize ${statusBadgeClass[b.status] ?? ''}`}>
                      {statusLabel[b.status] ?? b.status}
                    </span>
                  </td>
                  <td className="text-end">
                    {b.status !== BOOKING_STATUS.CANCELLED && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                        onClick={() => onCancel(b.id)}
                      >
                        <FiXCircle size={16} />
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {sorted.length === 0 && (
        <p className="text-muted text-center py-5">You have no bookings yet.</p>
      )}

      <PaginationControls
        page={safePage}
        pageSize={PAGE_SIZE}
        total={sorted.length}
        onPageChange={setPage}
      />
    </div>
  )
}
