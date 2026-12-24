import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AreasPage } from '../features/settings/areas/AreasPage'
import { RolesPage } from '../features/settings/roles/RolesPage'
import { UsersPage } from '../features/settings/users/UsersPage'
import { Layout } from './Layout'
import { LoginPage } from '../features/auth/LoginPage'
import { SettingsPage } from '../features/settings/SettingsPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <Layout />,
    children: [
      {
        path: '/configuraciones',
        element: <SettingsPage />,
        children: [
          { index: true, element: <Navigate to="areas" replace /> },
          { path: 'areas', element: <AreasPage /> },
          { path: 'roles', element: <RolesPage /> },
          { path: 'usuarios', element: <UsersPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])