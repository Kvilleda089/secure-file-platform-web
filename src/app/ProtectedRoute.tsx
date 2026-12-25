import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { api, ApiError } from '../shared/api/secured-file-platform-api.client'
import type { SessionUser } from '../shared/api/types/type'
import { ErrorScreen } from '../shared/components/ErrorScreen'

export function ProtectedRoute() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [error, setError] = useState<ApiError | null>(null)

  useEffect(() => {
    api<SessionUser>('/auth/me')
      .then((r) => setUser(r.data))
      .catch((e: ApiError) => setError(e))
  }, [])

  if (error) {
    return error.status === 401
      ? <ErrorScreen title="No autorizado" message="Inicia sesión para ver esta página." />
      : <ErrorScreen code="Ups" title="No pudimos validar tu sesión" message={error.message} />
  }
  if (!user) return <p className="error-screen">Cargando…</p>
  if (user.role.code !== 'ADMIN') {
    return <ErrorScreen code="403" title="Acceso denegado" message="Solo el administrador puede entrar aquí." />
  }
  return <Outlet context={user} />
}