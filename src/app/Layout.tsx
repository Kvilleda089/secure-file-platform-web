import { Outlet, useNavigate, useOutletContext } from 'react-router-dom'
import { useSave } from '../shared/api/useSave'
import type { SessionUser } from '../shared/api/types/type'

export function Layout() {
  const user = useOutletContext<SessionUser>()
  const navigate = useNavigate()
  const { save, error } = useSave()

  const logout = async () => {
    const r = await save('/auth/logout', 'POST', undefined)
    if (r) navigate('/login')
  }

  return (
    <>
      <header>
        <strong>Archivos seguros</strong>
        <div className="toolbar">
          <span>{user.firstName} {user.lastName}</span>
          <button type="button" onClick={logout}>Cerrar sesión</button>
        </div>
      </header>
      {error && <p role="alert">{error}</p>}
      <main><Outlet /></main>
    </>
  )
}