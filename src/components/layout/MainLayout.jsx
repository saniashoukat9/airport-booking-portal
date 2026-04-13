import { useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { Sidebar } from '../Sidebar'

/** Clear Bootstrap modal state / stray backdrops so a dim layer never sticks on navigation */
function useClearStaleModalChrome() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    document.body.classList.remove('modal-open')
    document.body.style.removeProperty('padding-right')
    document.body.style.removeProperty('overflow')
    document.querySelectorAll('body > .modal-backdrop').forEach((el) => el.remove())
  }, [pathname])
}

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  useClearStaleModalChrome()

  return (
    <div className="portal-shell d-flex flex-column min-vh-100">
      <Navbar onToggleSidebar={() => setSidebarOpen((o) => !o)} />
      <div className="d-flex flex-grow-1 min-h-0">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="portal-main flex-grow-1 p-3 p-md-4">
          <div className="portal-main-inner mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
