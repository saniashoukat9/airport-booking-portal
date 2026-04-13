export function StatCard({ title, value, hint, icon }) {
  return (
    <div className="card portal-stat border-0 shadow-sm h-100">
      <div className="card-body d-flex gap-3 align-items-start">
        {icon && (
          <div className="portal-stat-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-muted small mb-1">{title}</p>
          <h3 className="h5 mb-0 fw-semibold">{value}</h3>
          {hint && <p className="small text-muted mb-0 mt-1">{hint}</p>}
        </div>
      </div>
    </div>
  )
}
