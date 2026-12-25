import { useEffect, useState } from 'react'
import type { User } from '../../../../shared/api/types/type';
import { api } from '../../../../shared/api/secured-file-platform-api.client';
import { FormDialog } from '../../../../shared/components/dialog/FormDialog';
import { PasswordInput } from '../../../../shared/components/PasswordInput';


export function ViewUserDialog({ userId, onClose }: { userId: string; onClose: () => void }) {
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<User>(`/users/${userId}`)
      .then((r) => setUser(r.data))
      .catch((e: Error) => setError(e.message))
  }, [userId])

  const rows = user && [
    ['Nombre', `${user.firstName} ${user.lastName}`],
    ['Usuario', user.username],
    ['Correo', user.email],
    ['Rol', user.role.name],
    ['Área', user.area?.name ?? 'Sin área'],
    ['Áreas gestionadas', user.managedAreas.map((m) => m.area.name).join(', ') || 'Ninguna'],
    ['Estado', user.isActive ? 'Activo' : 'Inactivo'],
    ['Creado', new Date(user.createdAt).toLocaleString('es-GT')],
  ]

  return (
    <FormDialog title="Detalle del usuario" error={error} onClose={onClose}>
      {rows ? (
        <dl className="detail">
          {rows.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      ) : !error && <p>Cargando…</p>}
    </FormDialog>
  )
}

export function PasswordDialog({ user, onClose }: { user: User; onClose: () => void }) {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const submit = () => {
    // TODO: llamar al servicio de cambio de contraseña cuando exista
    setError(password === confirm ? 'El cambio de contraseña aún no está disponible' : 'Las contraseñas no coinciden')
  }

  return (
    <FormDialog title={`Cambiar contraseña de ${user.username}`} error={error} onClose={onClose} onSubmit={submit}>
      <PasswordInput label="Nueva contraseña" required minLength={10} maxLength={128} autoComplete="new-password"
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <PasswordInput label="Confirmar contraseña" required minLength={10} maxLength={128} autoComplete="new-password"
        value={confirm} onChange={(e) => setConfirm(e.target.value)} />
    </FormDialog>
  )
}