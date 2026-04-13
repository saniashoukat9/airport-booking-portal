import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  // Sync form when context user updates (e.g. after save)
  useEffect(() => {
    if (!user) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync controlled fields from context
    setName(user.name)
    setPhone(user.phone ?? '')
  }, [user])

  if (!user) return null

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Name is required.'
    if (password && password.length < 8) e.password = 'At least 8 characters if changing.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSave = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const updates = { name: name.trim(), phone: phone.trim() }
    if (password) updates.password = password
    updateProfile(user.id, updates)
    setPassword('')
    toast.success('Profile updated')
  }

  return (
    <div>
      <h1 className="h3 fw-semibold mb-1">Profile</h1>
      <p className="text-muted mb-4">Update your contact details and security.</p>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm portal-card">
            <div className="card-body p-4">
              <form onSubmit={onSave} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="pf-name">
                    Full name
                  </label>
                  <input
                    id="pf-name"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input className="form-control" value={user.email} disabled readOnly />
                  <div className="form-text">Email cannot be changed in this demo.</div>
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="pf-phone">
                    Phone
                  </label>
                  <input
                    id="pf-phone"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="pf-pass">
                    New password <span className="text-muted fw-normal">(optional)</span>
                  </label>
                  <input
                    id="pf-pass"
                    type="password"
                    autoComplete="new-password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
                <button type="submit" className="btn portal-btn-primary">
                  Save changes
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm portal-card h-100">
            <div className="card-body p-4">
              <h2 className="h6 fw-semibold mb-3">Account</h2>
              <dl className="row small mb-0">
                <dt className="col-5 text-muted">Role</dt>
                <dd className="col-7 text-capitalize mb-2">{user.role}</dd>
                <dt className="col-5 text-muted">User ID</dt>
                <dd className="col-7 font-monospace mb-0">{user.id}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
