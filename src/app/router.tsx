import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Layout } from './Layout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '../features/auth/LoginPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { AreasPage } from '../features/settings/areas/AreasPage'
import { RolesPage } from '../features/settings/roles/RolesPage'
import { UsersPage } from '../features/settings/users/UsersPage'
import { ErrorScreen } from '../shared/components/ErrorScreen'
import { FilesPage } from '../features/files/FilesPage'
import { AdminRoute } from './AdminRoute'
import { AuditRoute } from './AuditRoute'
import { AuditPage } from '../features/audit/AuditPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/401', element: <ErrorScreen title="No autorizado" message="Tu sesión no es válida o ya venció." /> },
  {
    element: <ProtectedRoute />,
    children: [{
      element: <Layout />,
      children: [
        { path: '/archivos', element: <FilesPage /> },
        { element: <AuditRoute />, children: [{ path: '/historial', element: <AuditPage /> }] },
        {
          element: <AdminRoute />,
          children: [{
            path: '/configuraciones',
            element: <SettingsPage />,
            children: [
              { index: true, element: <Navigate to="areas" replace /> },
              { path: 'areas', element: <AreasPage /> },
              { path: 'roles', element: <RolesPage /> },
              { path: 'usuarios', element: <UsersPage /> },
            ],
          }],
        },
      ],
    }],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])