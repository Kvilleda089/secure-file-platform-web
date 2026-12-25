import { useState, type SyntheticEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSave } from '../../shared/api/useSave'
import { PasswordInput } from '../../shared/components/PasswordInput'

export function LoginPage() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const { save, saving, error } = useSave()

  const submit = async (e: SyntheticEvent) => {
    e.preventDefault()
    const r = await save('/auth/login', 'POST', { identifier: identifier.trim(), password })
    if (r) navigate('/configuraciones/areas')
  }

  return (
    <form className="login" onSubmit={submit}>
      <h1>Iniciar sesión</h1>
      <label>Correo o usuario
        <input required autoComplete="username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
      </label>
      <PasswordInput label="Contraseña" required autoComplete="current-password"
        value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button disabled={saving}>{saving ? 'Entrando…' : 'Iniciar sesión'}</button>
    </form>
  )
}