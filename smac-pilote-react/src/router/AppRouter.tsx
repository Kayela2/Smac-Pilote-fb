import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import AppLayout from '@/components/layout/AppLayout'
import Spinner from '@/components/ui/Spinner'

const SignIn = lazy(() => import('@/pages/auth/SignIn'))
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard'))
const MyTasks = lazy(() => import('@/pages/my-tasks/MyTasks'))
const Planning = lazy(() => import('@/pages/planning/Planning'))
const ProjectDetails = lazy(() => import('@/pages/project-details/ProjectDetails'))
const NotFound = lazy(() => import('@/pages/not-found/NotFound'))

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner fullScreen />}>
        <Routes>
          <Route path="/" element={<Navigate to="/authentication/signin" replace />} />
          <Route path="/authentication/signin" element={<SignIn />} />

          {/* Pages with sidebar + header layout */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-tasks" element={<MyTasks />} />
            <Route path="/planning" element={<Planning />} />
            <Route path="/project-details/:id/*" element={<ProjectDetails />} />
          </Route>

          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
