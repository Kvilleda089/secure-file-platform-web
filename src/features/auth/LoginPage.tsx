import type { SyntheticEvent } from 'react'
import { useNavigate } from 'react-router-dom'

export function LoginPage() {
  const navigate = useNavigate()

  const submit = (e: SyntheticEvent) => {
    e.preventDefault()
    
    navigate('/configuraciones/areas')
  }

  return (
    <form className="login" onSubmit={submit}>
      <h1>Iniciar sesión</h1>
      <label>Usuario:<input type="email" required autoComplete="username" /></label>
      <label>Contraseña<input type="password" required autoComplete="current-password" /></label>
      <button>Iniciar sesión</button>
    </form>
  )
}