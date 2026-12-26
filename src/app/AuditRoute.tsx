import { Outlet, useOutletContext } from 'react-router-dom'
import type { SessionUser } from '../shared/api/types/type'
import { ErrorScreen } from '../shared/components/ErrorScreen'

export function AuditRoute() {
  const user = useOutletContext<SessionUser>()
  return user.role.hierarchyLevel >= 3
    ? <Outlet context={user} />
    : <ErrorScreen code="403" title="Acceso denegado" message="Solo gerencia y administración pueden ver el historial." />
}