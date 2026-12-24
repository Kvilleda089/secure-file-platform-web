import { NavLink, Outlet } from 'react-router-dom'

export function SettingsPage() {
  return (
    <>
      <h1>Configuraciones</h1>
      <nav>
        <NavLink to="areas">Áreas</NavLink>
        <NavLink to="roles">Roles</NavLink>
        <NavLink to="usuarios">Usuarios</NavLink>
      </nav>
      <Outlet />
    </>
  )
}