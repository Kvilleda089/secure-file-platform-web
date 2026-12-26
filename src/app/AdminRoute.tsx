import { Outlet, useOutletContext } from 'react-router-dom'
import type { SessionUser } from '../shared/api/types/type'
import { ErrorScreen } from '../shared/components/ErrorScreen'

export function AdminRoute() {
  const user = useOutletContext<SessionUser>()
  return user.role.code === 'ADMIN'
    ? <Outlet context={user} />
    : <ErrorScreen code="403" title="Acceso denegado" message="Solo el administrador puede entrar aquí." />
}