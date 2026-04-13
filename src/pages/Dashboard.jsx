import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  FiClipboard,
  FiDollarSign,
  FiUsers,
  FiMapPin,
  FiClock,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi'
import { DashboardTrendChart } from '../components/DashboardTrendChart'
import { StatCard } from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { BOOKING_STATUS } from '../data/seed'

function getRecentMonthBuckets(total = 6) {
  const now = new Date()
  return Array.from({ length: total }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (total - 1 - index), 1)
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: date.toLocaleString('en-US', { month: 'short' }),
      year: date.getFullYear(),
      month: date.getMonth(),
    }
  })
}

export default function Dashboard() {
  const { user, users } = useAuth()
  const { flights, bookings, myBookings } = useData()
  const role = user?.role
  const monthBuckets = useMemo(() => getRecentMonthBuckets(6), [])

  const stats = useMemo(() => {
    if (role === 'passenger') {
      const active = myBookings.filter((b) => b.status !== BOOKING_STATUS.CANCELLED)
      const upcoming = active.filter((b) => {
        const f = flights.find((x) => x.id === b.flightId)
        return f && new Date(f.depart) >= new Date(new Date().toDateString())
      })
      const spent = active.reduce((sum, b) => {
        const f = flights.find((x) => x.id === b.flightId)
        if (!f) return sum
        return sum + f.price * (b.seats?.length || 1)
      }, 0)
      return {
        cards: [
          {
            title: 'Active bookings',
            value: active.length,
            hint: 'Excluding cancelled',
            icon: <FiClipboard size={22} />,
          },
          {
            title: 'Upcoming trips',
            value: upcoming.length,
            hint: 'From today onward',
            icon: <FiClock size={22} />,
          },
          {
            title: 'Estimated spend',
            value: `$${spent.toLocaleString()}`,
            hint: 'Based on current prices',
            icon: <FiDollarSign size={22} />,
          },
        ],
      }
    }
    if (role === 'employee') {
      const pending = bookings.filter((b) => b.status === BOOKING_STATUS.PENDING)
      return {
        cards: [
          {
            title: 'Pending bookings',
            value: pending.length,
            hint: 'Awaiting confirmation',
            icon: <FiClipboard size={22} />,
          },
          {
            title: 'All bookings',
            value: bookings.length,
            hint: 'Including cancelled',
            icon: <FiMapPin size={22} />,
          },
        ],
      }
    }
    const activeBookings = bookings.filter((b) => b.status !== BOOKING_STATUS.CANCELLED)
    return {
      cards: [
        {
          title: 'Flights',
          value: flights.length,
          hint: 'In schedule',
          icon: <FiMapPin size={22} />,
        },
        {
          title: 'Users',
          value: users.length,
          hint: 'Registered accounts',
          icon: <FiUsers size={22} />,
        },
        {
          title: 'Active bookings',
          value: activeBookings.length,
          hint: 'Non-cancelled',
          icon: <FiClipboard size={22} />,
        },
      ],
    }
  }, [role, myBookings, bookings, flights, users.length])

  const belowCards = useMemo(() => {
    if (role === 'passenger') {
      const recent = [...myBookings]
        .filter((b) => b.status !== BOOKING_STATUS.CANCELLED)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3)
      return {
        title: 'Quick actions & recent activity',
        quickLinks: [
          { to: '/flights', label: 'Search & book a flight', desc: 'Filters, dates, and seat map' },
          { to: '/booking', label: 'Manage my bookings', desc: 'View or cancel reservations' },
          { to: '/profile', label: 'Update profile', desc: 'Name, phone, and password' },
        ],
        recent:
          recent.length > 0
            ? recent.map((b) => {
                const f = flights.find((x) => x.id === b.flightId)
                return {
                  id: b.id,
                  line: f ? `${f.flightNo} · ${f.origin} → ${f.destination}` : 'Flight',
                  sub: `${b.passengerName} · ${(b.seats || []).join(', ') || '—'} · ${b.status}`,
                }
              })
            : null,
        tip: 'Tip: Use departure date filter on Flights to narrow results quickly.',
      }
    }
    if (role === 'employee') {
      const pending = bookings.filter((b) => b.status === BOOKING_STATUS.PENDING).length
      return {
        title: 'Desk checklist',
        quickLinks: [
          { to: '/booking', label: 'Open booking queue', desc: 'Update status for passengers' },
          { to: '/profile', label: 'Your profile', desc: 'Contact details' },
          { to: '/contact', label: 'Support', desc: 'Log an internal note (demo)' },
        ],
        alert:
          pending > 0
            ? `${pending} booking${pending === 1 ? '' : 's'} still marked pending — confirm or follow up when ready.`
            : 'No pending bookings right now. Great job staying on top of the queue.',
        tip: 'Use the status dropdown on each row to move bookings from pending → confirmed → checked in.',
      }
    }
    return {
      title: 'Operations overview',
      quickLinks: [
        { to: '/flights', label: 'Flight schedule', desc: 'Add, edit, or remove legs' },
        { to: '/users', label: 'User directory', desc: 'Roles and access (demo)' },
        { to: '/booking', label: 'All bookings', desc: 'Search and adjust statuses' },
      ],
      statsLine: `${flights.length} flights published · ${users.length} accounts · ${bookings.length} total booking records (including cancelled).`,
      tip: 'Deleting a flight cancels linked bookings in this demo so seats stay consistent.',
    }
  }, [role, myBookings, bookings, flights, users.length])

  const chartConfig = useMemo(() => {
    if (role === 'passenger') {
      const values = monthBuckets.map(({ year, month }) =>
        myBookings.reduce((sum, booking) => {
          if (booking.status === BOOKING_STATUS.CANCELLED) return sum
          const createdAt = new Date(booking.createdAt)
          if (createdAt.getFullYear() !== year || createdAt.getMonth() !== month) return sum
          const flight = flights.find((item) => item.id === booking.flightId)
          if (!flight) return sum
          return sum + flight.price * (booking.seats?.length || 1)
        }, 0)
      )

      return {
        title: 'My booking spend',
        subtitle: 'Estimated monthly spend trend based on your bookings.',
        labels: monthBuckets.map((bucket) => bucket.label),
        values,
        color: '#2563eb',
        yFormat: (value) => `$${Number(value).toLocaleString()}`,
        emptyText: 'Book a flight to see your travel trend here.',
      }
    }

    if (role === 'employee') {
      const values = monthBuckets.map(({ year, month }) =>
        bookings.filter((booking) => {
          const createdAt = new Date(booking.createdAt)
          return (
            createdAt.getFullYear() === year &&
            createdAt.getMonth() === month &&
            booking.status !== BOOKING_STATUS.CANCELLED
          )
        }).length
      )

      return {
        title: 'Booking flow trend',
        subtitle: 'Monthly incoming booking volume for desk operations.',
        labels: monthBuckets.map((bucket) => bucket.label),
        values,
        color: '#f59e0b',
        yFormat: (value) => `${Number(value)} bookings`,
        emptyText: 'New reservations will appear here for desk staff.',
      }
    }

    const values = monthBuckets.map(({ year, month }) =>
      bookings.reduce((sum, booking) => {
        if (booking.status === BOOKING_STATUS.CANCELLED) return sum
        const createdAt = new Date(booking.createdAt)
        if (createdAt.getFullYear() !== year || createdAt.getMonth() !== month) return sum
        const flight = flights.find((item) => item.id === booking.flightId)
        if (!flight) return sum
        return sum + flight.price * (booking.seats?.length || 1)
      }, 0)
    )

    return {
      title: 'Revenue overview',
      subtitle: 'Monthly booking revenue generated from active reservations.',
      labels: monthBuckets.map((bucket) => bucket.label),
      values,
      color: '#7c3aed',
      yFormat: (value) => `$${Number(value).toLocaleString()}`,
      emptyText: 'Add flights or bookings to populate the operations graph.',
    }
  }, [role, myBookings, flights, bookings, monthBuckets])

  return (
    <div>
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-semibold mb-1">Dashboard</h1>
          <p className="text-muted mb-0">
            Hello, {user?.name}. Here is a quick overview of your workspace.
          </p>
        </div>
        {role === 'passenger' && (
          <Link to="/flights" className="btn portal-btn-primary">
            Search flights
          </Link>
        )}
        {role === 'employee' && (
          <Link to="/booking" className="btn portal-btn-primary">
            Open bookings
          </Link>
        )}
        {role === 'admin' && (
          <Link to="/users" className="btn portal-btn-primary">
            Manage users
          </Link>
        )}
      </div>
      <div className="row g-3">
        {stats.cards.map((c) => (
          <div key={c.title} className="col-12 col-md-6 col-xl-4">
            <StatCard {...c} />
          </div>
        ))}
      </div>

      <section className="mt-4">
        <DashboardTrendChart {...chartConfig} />
      </section>

      <section className="mt-4 mt-lg-5">
        <h2 className="h5 fw-semibold mb-3">{belowCards.title}</h2>
        <div className="row g-3">
          <div className="col-12 col-lg-7">
            <div className="card border-0 shadow-sm portal-card h-100">
              <div className="card-body p-4">
                <p className="small text-uppercase text-muted fw-semibold mb-3">Shortcuts</p>
                <ul className="list-unstyled mb-0 dashboard-quick-links">
                  {belowCards.quickLinks.map((item) => (
                    <li key={item.to} className="mb-2">
                      <Link
                        to={item.to}
                        className="dashboard-quick-link d-flex align-items-start justify-content-between gap-3 rounded-3 p-3 text-decoration-none"
                      >
                        <span>
                          <span className="fw-semibold d-block text-body">{item.label}</span>
                          <span className="small text-muted">{item.desc}</span>
                        </span>
                        <FiArrowRight className="text-muted flex-shrink-0 mt-1" size={18} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="card border-0 shadow-sm portal-card h-100">
              <div className="card-body p-4 d-flex flex-column">
                {role === 'passenger' && belowCards.recent && (
                  <>
                    <p className="small text-uppercase text-muted fw-semibold mb-3">Recent bookings</p>
                    <ul className="list-unstyled mb-0 flex-grow-1">
                      {belowCards.recent.map((r, i, arr) => (
                        <li
                          key={r.id}
                          className={`d-flex gap-2 ${i < arr.length - 1 ? 'mb-3 pb-3 border-bottom border-light-subtle' : ''}`}
                        >
                          <FiCheckCircle className="text-success flex-shrink-0 mt-1" size={18} aria-hidden />
                          <div>
                            <span className="fw-medium d-block small">{r.line}</span>
                            <span className="small text-muted">{r.sub}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {role === 'passenger' && !belowCards.recent && (
                  <>
                    <p className="small text-uppercase text-muted fw-semibold mb-2">Recent bookings</p>
                    <p className="text-muted small mb-0">No active bookings yet. Book a flight to see activity here.</p>
                  </>
                )}
                {role === 'employee' && (
                  <>
                    <p className="small text-uppercase text-muted fw-semibold mb-3">Queue status</p>
                    <div className="d-flex gap-2 mb-3">
                      <FiAlertCircle className="text-warning flex-shrink-0 mt-1" size={20} aria-hidden />
                      <p className="small mb-0">{belowCards.alert}</p>
                    </div>
                  </>
                )}
                {role === 'admin' && (
                  <>
                    <p className="small text-uppercase text-muted fw-semibold mb-3">Snapshot</p>
                    <p className="small mb-0">{belowCards.statsLine}</p>
                  </>
                )}
                <div className="dashboard-tip rounded-3 p-3 mt-auto">
                  <p className="small mb-0 text-muted">
                    <span className="fw-semibold text-body">Note · </span>
                    {belowCards.tip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
