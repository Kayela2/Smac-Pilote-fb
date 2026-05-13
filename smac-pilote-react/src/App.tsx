import { AuthProvider } from '@/context/AuthContext'
import AppRouter from '@/router/AppRouter'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
      <ToastContainer position="top-right" autoClose={4000} />
    </AuthProvider>
  )
}
