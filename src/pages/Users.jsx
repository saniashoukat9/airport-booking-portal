import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import { PaginationControls } from '../components/PaginationControls'
import { useAuth } from '../context/AuthContext'

const PAGE_SIZE = 6
const emptyForm = { name: '', email: '', password: '', role: 'passenger', phone: '' }

export default function Users() {
  const { user, users, adminCreateUser, adminDeleteUser } = useAuth()
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const totalPages = Math.max(1, Math.ceil(users.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return users.slice(start, start + PAGE_SIZE)
  }, [users, safePage])

  if (!user || user.role !== 'admin') return <Navigate to="/dashboard" replace />

  const openModal = () => {
    setModal(true)
    setForm(emptyForm)
    setErrors({})
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.password || form.password.length < 8) e.password = 'Min 8 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const save = () => {
    if (!validate()) return
    const res = adminCreateUser({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
      phone: form.phone,
    })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success('User created')
    setModal(false)
  }

  const remove = (id) => {
    if (id === user.id) {
      toast.error('You cannot delete your own account here.')
      return
    }
    if (!window.confirm('Delete this user? Their session will end if active.')) return
    adminDeleteUser(id)
    toast.info('User removed')
  }

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-semibold mb-1">Users</h1>
          <p className="text-muted mb-0">Create accounts and manage roles.</p>
        </div>
        <button
          type="button"
          className="btn portal-btn-primary d-inline-flex align-items-center gap-2"
          onClick={openModal}
        >
          <FiPlus size={18} />
          Add user
        </button>
      </div>

      <div className="table-responsive portal-table-wrap rounded-3 shadow-sm border-0 bg-body">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((u) => (
              <tr key={u.id}>
                <td className="fw-semibold">{u.name}</td>
                <td className="small">{u.email}</td>
                <td>
                  <span className="badge portal-badge-soft text-capitalize">{u.role}</span>
                </td>
                <td className="small text-muted">{u.phone || '—'}</td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label="Delete user"
                    disabled={u.id === user.id}
                    onClick={() => remove(u.id)}
                  >
                    <FiTrash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginationControls
        page={safePage}
        pageSize={PAGE_SIZE}
        total={users.length}
        onPageChange={setPage}
      />

      {modal && (
        <>
          <div
            className="portal-modal-backdrop"
            onClick={() => setModal(false)}
            role="presentation"
            aria-hidden
          />
          <div className="modal show d-block portal-modal" role="dialog" aria-modal="true">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-0">
                  <h2 className="h5 modal-title">New user</h2>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setModal(false)} />
                </div>
                <div className="modal-body">
                  <div className="mb-2">
                    <label className="form-label small">Name</label>
                    <input
                      className={`form-control form-control-sm ${errors.name ? 'is-invalid' : ''}`}
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Email</label>
                    <input
                      type="email"
                      className={`form-control form-control-sm ${errors.email ? 'is-invalid' : ''}`}
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Password</label>
                    <input
                      type="password"
                      className={`form-control form-control-sm ${errors.password ? 'is-invalid' : ''}`}
                      value={form.password}
                      onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Role</label>
                    <select
                      className="form-select form-select-sm"
                      value={form.role}
                      onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                    >
                      <option value="passenger">Passenger</option>
                      <option value="employee">Employee</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="mb-0">
                    <label className="form-label small">Phone</label>
                    <input
                      className="form-control form-control-sm"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setModal(false)}>
                    Cancel
                  </button>
                  <button type="button" className="btn portal-btn-primary" onClick={save}>
                    Create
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
