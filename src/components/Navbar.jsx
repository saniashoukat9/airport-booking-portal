import { Link } from 'react-router-dom'
import { FiMenu } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

export function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth()

  return (
    <header className="portal-navbar shadow-sm">
      <div className="d-flex align-items-center gap-3 flex-grow-1 min-w-0">
        <button
          type="button"
          className="btn btn-link text-decoration-none p-2 d-lg-none portal-icon-btn"
          aria-label="Open menu"
          onClick={onToggleSidebar}
        >
          <FiMenu size={22} />
        </button>
        <Link to="/dashboard" className="portal-brand text-decoration-none d-flex align-items-center gap-2">
          <span className="portal-brand-mark rounded-2 d-inline-flex align-items-center justify-content-center">
            <i className="bi bi-airplane-engines-fill" aria-hidden />
          </span>
          <span className="fw-semibold text-truncate">SkyPort</span>
        </Link>
      </div>
      <div className="d-flex align-items-center gap-2 flex-shrink-0">
        <div className="dropdown">
          <button
            className="btn btn-sm portal-user-btn dropdown-toggle d-flex align-items-center gap-2"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span className="portal-avatar rounded-circle d-inline-flex align-items-center justify-content-center small fw-semibold">
              {user?.name?.charAt(0) ?? '?'}
            </span>
            <span className="d-none d-md-inline text-truncate max-w-10rem">{user?.name}</span>
          </button>
          <ul className="dropdown-menu dropdown-menu-end shadow border-0 portal-dropdown">
            <li>
              <span className="dropdown-item-text small text-muted text-capitalize">
                {user?.role}
              </span>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <Link className="dropdown-item" to="/profile">
                Profile
              </Link>
            </li>
            <li>
              <button type="button" className="dropdown-item text-danger" onClick={logout}>
                Log out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
