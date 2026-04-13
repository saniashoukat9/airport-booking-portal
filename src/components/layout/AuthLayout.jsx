import { useEffect } from 'react'
import { Link } from 'react-router-dom'

/**
 * @param {object} props
 * @param {boolean} [props.noScrollbar] — lock page scroll & fit login/register in one viewport (no scrollbar)
 */
export function AuthLayout({ children, title, subtitle, hero, noScrollbar }) {
  useEffect(() => {
    if (!noScrollbar) return
    const prevOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
    }
  }, [noScrollbar])

  return (
    <div
      className={`auth-layout d-flex flex-column ${noScrollbar ? 'auth-layout--fit' : 'min-vh-100'}`}
    >
      <div
        className={`auth-layout-header border-bottom portal-auth-header glass-header ${noScrollbar ? 'py-2' : 'py-3'} px-3`}
      >
        <div className="container-fluid px-3 px-lg-4 d-flex align-items-center justify-content-between">
          <Link to="/" className="portal-brand text-decoration-none d-flex align-items-center gap-2">
            <span className="portal-brand-mark rounded-2 d-inline-flex align-items-center justify-content-center auth-header-mark">
              <i className="bi bi-airplane-engines-fill" aria-hidden />
            </span>
            <span className="fw-semibold">SkyPort</span>
          </Link>
          <div className="d-flex align-items-center gap-3">
            <Link to="/contact" className="small text-decoration-none text-muted">
              Contact
            </Link>
          </div>
        </div>
      </div>
      <div
        className={`auth-layout-main flex-grow-1 d-flex align-items-center px-3 ${
          noScrollbar ? 'auth-layout-main--fit' : 'py-4 py-lg-5'
        }`}
      >
        <div
          className={`auth-layout-inner container-fluid px-3 px-lg-4 w-100 ${noScrollbar ? 'auth-layout-inner--fit' : ''}`}
          style={{ maxWidth: hero ? 1040 : 440 }}
        >
          {hero ? (
            <div
              className={`row align-items-center justify-content-center ${
                noScrollbar ? 'auth-split-row g-3 g-lg-4' : 'g-4 g-lg-5'
              }`}
            >
              <div className="col-lg-6 order-2 order-lg-1">{hero}</div>
    <div className="col-12 col-lg-5 order-1 order-lg-2">
                {title && (
                  <h1
                    className={`fw-bold auth-login-title lh-tight ${noScrollbar ? 'auth-title--compact mb-2' : 'h2 mb-3'}`}
                  >
                    {title}
                  </h1>
                )}
                {subtitle && (
                  <p className={`text-muted lh-lg ${noScrollbar ? 'auth-subtitle--compact mb-3' : 'mb-4 lead'}`}>
                    {subtitle}
                  </p>
                )}
                {children}
              </div>
            </div>
          ) : (
            <>
              {title && <h1 className="h3 fw-semibold mb-1">{title}</h1>}
              {subtitle && <p className="text-muted mb-4">{subtitle}</p>}
              {children}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
