import { NavLink, Outlet, useNavigate, useOutletContext } from 'react-router-dom'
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
        <strong className="brand"><img src="/favicon.svg" alt="" width="28" height="28" />Archivos seguros</strong>
        <nav className="mainnav">
          <NavLink to="/archivos">Archivos</NavLink>
          {user.role.hierarchyLevel >= 3 && <NavLink to="/historial">Historial</NavLink>}
          {user.role.code === 'ADMIN' && <NavLink to="/configuraciones">Configuraciones</NavLink>}
        </nav>
        <div className="toolbar">
          <span>{user.firstName} {user.lastName}</span>
          <button type="button" onClick={logout}>Cerrar sesión</button>
        </div>
      </header>
      {error && <p role="alert">{error}</p>}
      <main><Outlet context={user} /></main>
    </>
  )
}