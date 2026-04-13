import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiLock, FiMail, FiShield, FiZap } from 'react-icons/fi'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../context/AuthContext'

const initial = { email: '', password: '' }

function LoginHero() {
  return (
    <div className="auth-login-hero auth-hero--compact auth-hero--elevated rounded-3 p-4 text-white h-100 d-flex flex-column justify-content-center">
      <p className="auth-login-hero-badge text-uppercase small fw-semibold mb-2 tracking-wide hero-badge-tight">
        SkyPort 
      </p>

      <h2 className="fw-bold hero-heading-tight mb-3 lh-sm">
        Fly smarter with one connected portal.
      </h2>

      <ul className="list-unstyled mb-0 auth-login-hero-list">
        <li className="d-flex gap-3 mb-3">
          <FiZap size={18} />
          <div>
            <span className="fw-semibold d-block">Live seat maps</span>
            <span className="hero-li-sub">Pick seats before you confirm.</span>
          </div>
        </li>

        <li className="d-flex gap-3 mb-3">
          <FiShield size={18} />
          <div>
            <span className="fw-semibold d-block">Role-based access</span>
            <span className="hero-li-sub">Passenger, desk, admin flows.</span>
          </div>
        </li>

        <li className="d-flex gap-3">
          <FiLock size={18} />
          <div>
            <span className="fw-semibold d-block">Local demo data</span>
            <span className="hero-li-sub">Stored in this browser only.</span>
          </div>
        </li>
      </ul>
    </div>
  )
}

export default function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to={from} replace />

  const validate = () => {
    const e = {}

    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email.'

    if (!form.password) e.password = 'Password is required.'

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return

    const res = login(form.email, form.password)

    if (!res.ok) {
      toast.error(res.error)
      return
    }

    toast.success('Welcome back!')
  }

  return (
      <AuthLayout
        hero={<LoginHero />}
        title="Welcome back"
        subtitle="Sign in to SkyPort and book your flight."
        noScrollbar
      >

      <input type="text" name="fake_user" style={{ display: 'none' }} />
      <input type="password" name="fake_pass" style={{ display: 'none' }} />

      <div className="auth-login-card card border-0 overflow-hidden auth-card--glass">
        <div className="auth-login-card-accent" aria-hidden />

        <div className="card-body auth-card-body--comfortable p-4">

          <form onSubmit={onSubmit} autoComplete="off" noValidate>

            {/* EMAIL */}
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="login-email"
              >
                Email
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiMail className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="login-email"
                  type="email"
                  className={`form-control ps-4 border-start-0 ps-0 ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="enter email"
                  value={form.email}
                  name="login_email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
                {errors.email && (
                  <div className="invalid-feedback d-block mt-1">{errors.email}</div>
                )}
              </div>
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="login-password"
              >
                Password
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiLock className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="login-password"
                  type="password"
                  className={`form-control ps-4 border-start-0 ps-0 ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="enter password"
                  value={form.password}
                  name="login_password"
                  autoComplete="new-password"
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                />
                {errors.password && (
                  <div className="invalid-feedback d-block mt-1">{errors.password}</div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="btn portal-btn-primary w-100 py-2 rounded-3 fw-semibold text-light"
            >
              Sign in to SkyPort
            </button>
          </form>

          {/* DEMO LOGINS */}
          <div className="auth-demo-hint rounded-3 p-3 mt-4 demo-hint--elevated">
            <p className="small fw-semibold text-uppercase text-muted mb-2">
              Demo logins
            </p>
            <p className="small mb-0 text-muted lh-sm">
              passenger@demo.com, employee@demo.com, admin@demo.com
              <br />
              Password: <code className="portal-code">password123</code>
            </p>
          </div>
        </div>
      </div>

      <p className="text-center mt-3 mb-0 small">
        New here?{' '}
        <Link to="/register" className="fw-semibold text-decoration-none">
          Create a passenger account
        </Link>
      </p>
    </AuthLayout>
  )
}
