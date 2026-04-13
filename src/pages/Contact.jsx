import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthLayout } from '../components/layout/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { STORAGE_KEYS } from '../data/seed'

const initial = { name: '', email: '', subject: '', message: '' }

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.messages)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return []
}

export default function Contact() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    ...initial,
    name: user?.name ?? '',
    email: user?.email ?? '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.subject.trim()) e.subject = 'Required'
    if (!form.message.trim()) e.message = 'Please enter a message.'
    else if (form.message.trim().length < 10) e.message = 'At least 10 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const list = loadMessages()
    list.push({
      id: `m_${Date.now()}`,
      ...form,
      userId: user?.id ?? null,
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(list))
    setForm({ ...initial, name: user?.name ?? '', email: user?.email ?? '' })
    toast.success('Thanks! Your message was saved locally for this demo.')
  }

  return (
    <AuthLayout
      title="Contact & support"
      subtitle="Questions about SkyPort? Send us a note — stored in your browser for this demo."
    >
      {user && (
        <p className="small text-muted mb-3">
          Signed in as {user.email}.{' '}
          <Link to="/dashboard" className="fw-semibold text-decoration-none">
            Back to dashboard
          </Link>
        </p>
      )}
      {!user && (
        <p className="small text-muted mb-3">
          <Link to="/login" className="fw-semibold text-decoration-none">
            Sign in
          </Link>{' '}
          for full portal access.
        </p>
      )}
      <div className="card border-0 shadow-sm portal-card">
        <div className="card-body p-4">
          <form onSubmit={onSubmit} noValidate>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="ct-name">
                  Name
                </label>
                <input
                  id="ct-name"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="ct-email">
                  Email
                </label>
                <input
                  id="ct-email"
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="ct-subject">
                  Subject
                </label>
                <input
                  id="ct-subject"
                  className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                />
                {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="ct-msg">
                  Message
                </label>
                <textarea
                  id="ct-msg"
                  rows={5}
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>
            </div>
            <button type="submit" className="btn portal-btn-primary mt-3">
              Send message
            </button>
          </form>
        </div>
      </div>
    </AuthLayout>
  )
}
