import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
          <ToastContainer
            position="top-right"
            autoClose={3200}
            hideProgressBar={false}
            closeOnClick
            pauseOnHover
            theme="colored"
          />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
