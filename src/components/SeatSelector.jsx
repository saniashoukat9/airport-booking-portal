import { allSeatIds } from '../data/seed'

export function SeatSelector({ booked, selected, onToggle, maxSelectable }) {
  const ids = allSeatIds()

  const rows = {}
  ids.forEach((id) => {
    const row = id.replace(/[A-F]$/, '')
    if (!rows[row]) rows[row] = []
    rows[row].push(id)
  })

  const canSelectMore = selected.length < maxSelectable

  return (
    <div className="seat-map">
      <div className="d-flex justify-content-center gap-4 mb-2 small text-muted">
        <span>A–C</span>
        <span className="opacity-25">|</span>
        <span>D–F</span>
      </div>
      {Object.keys(rows)
        .sort((a, b) => Number(a) - Number(b))
        .map((row) => (
          <div key={row} className="d-flex align-items-center justify-content-center gap-2 mb-2">
            <span className="seat-row-label text-muted small me-1">{row}</span>
            {rows[row].map((id) => {
              const isBooked = booked.has(id)
              const isSelected = selected.includes(id)
              const disabled = isBooked || (!isSelected && !canSelectMore)
              return (
                <button
                  key={id}
                  type="button"
                  className={`seat-btn ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                  disabled={disabled}
                  onClick={() => onToggle(id)}
                  title={isBooked ? 'Taken' : id}
                >
                  {id.slice(-1)}
                </button>
              )
            })}
          </div>
        ))}
      <p className="small text-muted mb-0 mt-2">
        Select up to {maxSelectable} seat{maxSelectable > 1 ? 's' : ''}. Selected: {selected.length}
      </p>
    </div>
  )
}
