import { Link, Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <>
      <header>
        <strong>Archivos seguros</strong>
        <Link to="/login">Cerrar sesión</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}