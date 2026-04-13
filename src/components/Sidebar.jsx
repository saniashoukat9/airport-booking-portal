import { NavLink } from 'react-router-dom'
import {
  FiLayout,
  FiMapPin,
  FiClipboard,
  FiUsers,
  FiUser,
  FiMail,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `portal-nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 ${isActive ? 'active' : ''}`

export function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const role = user?.role

  const items = []

  items.push({ to: '/dashboard', label: 'Dashboard', icon: <FiLayout size={18} /> })

  if (role === 'passenger') {
    items.push({ to: '/flights', label: 'Flights', icon: <FiMapPin size={18} /> })
    items.push({ to: '/booking', label: 'My bookings', icon: <FiClipboard size={18} /> })
  }

  if (role === 'employee') {
    items.push({ to: '/booking', label: 'Manage bookings', icon: <FiClipboard size={18} /> })
  }

  if (role === 'admin') {
    items.push({ to: '/flights', label: 'Flights', icon: <FiMapPin size={18} /> })
    items.push({ to: '/booking', label: 'Bookings', icon: <FiClipboard size={18} /> })
    items.push({ to: '/users', label: 'Users', icon: <FiUsers size={18} /> })
  }

  items.push({ to: '/profile', label: 'Profile', icon: <FiUser size={18} /> })
  items.push({ to: '/contact', label: 'Contact', icon: <FiMail size={18} /> })

  return (
    <>
      <div
        className={`portal-sidebar-backdrop ${open ? 'show' : ''}`}
        onClick={onClose}
        aria-hidden
      />
      <aside className={`portal-sidebar ${open ? 'open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between px-3 py-3 d-lg-none">
          <span className="fw-semibold">Menu</span>
          <button
            type="button"
            className="btn btn-link p-2 portal-icon-btn"
            aria-label="Close menu"
            onClick={onClose}
          >
            <FiX size={22} />
          </button>
        </div>
        <nav className="portal-nav px-2 pb-4 flex-grow-1">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} onClick={onClose}>
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="portal-sidebar-footer px-3 py-3 small text-muted">
          SkyPort &middot; Demo portal
        </div>
      </aside>
    </>
  )
}
