import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi'
import { PaginationControls } from '../../components/PaginationControls'
import { useData } from '../../context/DataContext'

const PAGE_SIZE = 5
const emptyForm = {
  flightNo: '',
  origin: '',
  destination: '',
  depart: '',
  arrive: '',
  price: '',
  aircraft: '',
}

export default function FlightManagement() {
  const { flights, addFlight, updateFlight, deleteFlight } = useData()
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const totalPages = Math.max(1, Math.ceil(flights.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return flights.slice(start, start + PAGE_SIZE)
  }, [flights, safePage])

  const openCreate = () => {
    setModal('create')
    setForm(emptyForm)
    setErrors({})
  }

  const openEdit = (f) => {
    setModal('edit')
    setForm({
      id: f.id,
      flightNo: f.flightNo,
      origin: f.origin,
      destination: f.destination,
      depart: f.depart.slice(0, 16),
      arrive: f.arrive.slice(0, 16),
      price: String(f.price),
      aircraft: f.aircraft,
    })
    setErrors({})
  }

  const validate = () => {
    const e = {}
    if (!form.flightNo.trim()) e.flightNo = 'Required'
    if (!form.origin.trim()) e.origin = 'Required'
    if (!form.destination.trim()) e.destination = 'Required'
    if (!form.depart) e.depart = 'Required'
    if (!form.arrive) e.arrive = 'Required'
    const price = Number(form.price)
    if (!form.price || Number.isNaN(price) || price < 0) e.price = 'Valid price required'
    if (!form.aircraft.trim()) e.aircraft = 'Required'
    if (form.depart && form.arrive && new Date(form.arrive) < new Date(form.depart)) {
      e.arrive = 'Must be after departure'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const save = () => {
    if (!validate()) return
    const payload = {
      flightNo: form.flightNo.trim(),
      origin: form.origin.trim(),
      destination: form.destination.trim(),
      depart: new Date(form.depart).toISOString(),
      arrive: new Date(form.arrive).toISOString(),
      price: Number(form.price),
      aircraft: form.aircraft.trim(),
    }
    if (modal === 'create') {
      addFlight(payload)
      toast.success('Flight added')
    } else {
      updateFlight(form.id, payload)
      toast.success('Flight updated')
    }
    setModal(null)
  }

  const remove = (id) => {
    if (!window.confirm('Cancel related bookings and remove this flight?')) return
    deleteFlight(id)
    toast.info('Flight removed')
  }

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-semibold mb-1">Flights</h1>
          <p className="text-muted mb-0">Create, edit, or remove scheduled flights.</p>
        </div>
        <button type="button" className="btn portal-btn-primary d-inline-flex align-items-center gap-2" onClick={openCreate}>
          <FiPlus size={18} />
          Add flight
        </button>
      </div>

      <div className="table-responsive portal-table-wrap rounded-3 shadow-sm border-0 bg-body">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Flight</th>
              <th>Route</th>
              <th>Departure</th>
              <th className="text-end">Price</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((f) => (
              <tr key={f.id}>
                <td>
                  <span className="fw-semibold">{f.flightNo}</span>
                  <div className="small text-muted">{f.aircraft}</div>
                </td>
                <td>
                  {f.origin}
                  <span className="text-muted mx-1">→</span>
                  {f.destination}
                </td>
                <td className="small">{new Date(f.depart).toLocaleString()}</td>
                <td className="text-end">${f.price}</td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary me-1"
                    aria-label="Edit"
                    onClick={() => openEdit(f)}
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label="Delete"
                    onClick={() => remove(f.id)}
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
        total={flights.length}
        onPageChange={setPage}
      />

      {modal && (
        <>
          <div
            className="portal-modal-backdrop"
            onClick={() => setModal(null)}
            role="presentation"
            aria-hidden
          />
          <div className="modal show d-block portal-modal" role="dialog" aria-modal="true">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-0">
                  <h2 className="h5 modal-title">{modal === 'create' ? 'New flight' : 'Edit flight'}</h2>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setModal(null)} />
                </div>
                <div className="modal-body">
                  <div className="row g-2">
                    <div className="col-12 col-md-6">
                      <label className="form-label small">Flight number</label>
                      <input
                        className={`form-control form-control-sm ${errors.flightNo ? 'is-invalid' : ''}`}
                        value={form.flightNo}
                        onChange={(e) => setForm((f) => ({ ...f, flightNo: e.target.value }))}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small">Aircraft</label>
                      <input
                        className={`form-control form-control-sm ${errors.aircraft ? 'is-invalid' : ''}`}
                        value={form.aircraft}
                        onChange={(e) => setForm((f) => ({ ...f, aircraft: e.target.value }))}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small">Origin</label>
                      <input
                        className={`form-control form-control-sm ${errors.origin ? 'is-invalid' : ''}`}
                        value={form.origin}
                        onChange={(e) => setForm((f) => ({ ...f, origin: e.target.value }))}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small">Destination</label>
                      <input
                        className={`form-control form-control-sm ${errors.destination ? 'is-invalid' : ''}`}
                        value={form.destination}
                        onChange={(e) => setForm((f) => ({ ...f, destination: e.target.value }))}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small">Depart (local)</label>
                      <input
                        type="datetime-local"
                        className={`form-control form-control-sm ${errors.depart ? 'is-invalid' : ''}`}
                        value={form.depart}
                        onChange={(e) => setForm((f) => ({ ...f, depart: e.target.value }))}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small">Arrive (local)</label>
                      <input
                        type="datetime-local"
                        className={`form-control form-control-sm ${errors.arrive ? 'is-invalid' : ''}`}
                        value={form.arrive}
                        onChange={(e) => setForm((f) => ({ ...f, arrive: e.target.value }))}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small">Price (USD)</label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        className={`form-control form-control-sm ${errors.price ? 'is-invalid' : ''}`}
                        value={form.price}
                        onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setModal(null)}>
                    Cancel
                  </button>
                  <button type="button" className="btn portal-btn-primary" onClick={save}>
                    Save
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
