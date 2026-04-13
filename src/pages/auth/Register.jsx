import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiCheckCircle, FiLock, FiMail, FiPhone, FiUser } from 'react-icons/fi'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../context/AuthContext'

const initial = { name: '', email: '', phone: '', password: '', confirm: '' }

function RegisterHero() {
  return (
    <div className="auth-login-hero auth-register-hero auth-hero--compact auth-hero--elevated rounded-3 p-4 text-white h-100 d-flex flex-column justify-content-center">
      <p className="auth-login-hero-badge text-uppercase small fw-semibold mb-2 tracking-wide hero-badge-tight">
        Create your account
      </p>
      <h2 className="fw-bold hero-heading-tight mb-3 lh-sm">Join SkyPort and book in minutes.</h2>
      <p className="opacity-90 mb-3 pe-lg-2 hero-lead-tight d-none d-md-block">
        <strong className="text-white">Passenger</strong> only — signed in right away; flights, seats, bookings in one place.
      </p>
      <ul className="list-unstyled mb-0 auth-login-hero-list auth-register-hero-list">
        <li className="d-flex gap-3 mb-3">
          <span className="auth-login-hero-icon auth-hero-icon--sm d-flex align-items-center justify-content-center rounded-3 flex-shrink-0">
            <FiUser size={18} aria-hidden />
          </span>
          <div>
            <span className="fw-semibold d-block">Book flights</span>
            <span className="hero-li-sub">Book flights in seconds to travel around the world.</span>
          </div>
        </li>
        <li className="d-flex gap-3 mb-3">
          <span className="auth-login-hero-icon auth-hero-icon--sm d-flex align-items-center justify-content-center rounded-3 flex-shrink-0">
            <FiCheckCircle size={18} aria-hidden />
          </span>
          <div>
            <span className="fw-semibold d-block">Instant access</span>
            <span className="hero-li-sub">Get started right away with your new account.</span>
          </div>
        </li>
      </ul>
    </div>
  )
}

export default function Register() {
  const { user, register } = useAuth()
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to="/dashboard" replace />

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.password) e.password = 'Password is required.'
    else if (form.password.length < 8) e.password = 'At least 8 characters.'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const res = register({
      name: form.name,
      email: form.email,
      password: form.password,
      phone: form.phone,
    })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success('Account created. You are signed in.')
  }

  return (
    <AuthLayout
      hero={<RegisterHero />}
      title="Create your account"
      noScrollbar
    >
      <div className="auth-login-card card border-0 overflow-hidden auth-card--glass">
        <div className="auth-login-card-accent" aria-hidden />
        <div className="card-body auth-card-body--comfortable p-4">
          <form onSubmit={onSubmit} noValidate>
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="reg-name"
              >
                Full name
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiUser className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="reg-name"
                  className={`form-control ps-3 border-start-0 ps-0 ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="enter name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
                {errors.name && <div className="invalid-feedback d-block mt-1">{errors.name}</div>}
              </div>
            </div>
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="reg-email"
              >
                Email
              </label>
              <div className="input-group  auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiMail className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="reg-email"
                  type="email"
                  className={`form-control ps-3 border-start-0 ps-0 ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="enter email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
                {errors.email && <div className="invalid-feedback d-block mt-1">{errors.email}</div>}
              </div>
            </div>
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="reg-phone"
              >
                Phone <span className="text-muted fw-normal text-lowercase">(optional)</span>
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiPhone className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="reg-phone"
                  className="form-control border-start-0 ps-0"
                  placeholder="+92"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                />
              </div>
            </div>
            <div className="mb-3">
              <label
                className="form-label fw-semibold small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="reg-password"
              >
                Password
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiLock className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="reg-password"
                  type="password"
                  className={`form-control ps-3 border-start-0 ps-0 ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="enter password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>
            </div>
            <div className="mb-3">
              <label
                className="form-label fw-semibold  small text-uppercase text-muted letter-spacing mb-2"
                htmlFor="reg-confirm"
              >
                Confirm password
              </label>
              <div className="input-group auth-input-group auth-input--comfortable">
                <span className="input-group-text border-end-0 bg-transparent">
                  <FiLock className="text-muted" size={18} aria-hidden />
                </span>
                <input
                  id="reg-confirm"
                  type="password"
                  className={`form-control ps-3 border-start-0 ps-0 ${errors.confirm ? 'is-invalid' : ''}`}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                  value={form.confirm}
                  onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
                />
                {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
              </div>
            </div>
            <button type="submit" className="btn portal-btn-primary w-100 py-2 rounded-3 fw-semibold">
              Create account
            </button>
          </form>

          <div className="auth-demo-hint rounded-3 p-3 mt-3 demo-hint--comfortable">
            <p className="small fw-semibold text-uppercase text-muted mb-2">Staff / admin?</p>
            <p className="small mb-0 text-muted lh-sm">
              Use demo logins on{' '}
              <Link to="/login" className="auth-login-link fw-semibold text-decoration-none">
                sign-in
              </Link>
              . New sign-ups are passengers only.
            </p>
          </div>
        </div>
      </div>

      <p className="text-center mt-3 mb-0 small">
        Already registered?{' '}
        <Link to="/login" className="fw-semibold text-decoration-none auth-login-link">
          Sign in instead
        </Link>
      </p>
    </AuthLayout>
  )
}
