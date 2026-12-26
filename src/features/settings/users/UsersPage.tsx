import { useState } from 'react'
import { useList } from '../../../shared/api/secured-file-platform-api.client'
import type { Area, Role, User } from '../../../shared/api/types/type'
import { useSave } from '../../../shared/api/useSave'
import { DataTable } from '../../../shared/components/DataTable'
import { FormDialog } from '../../../shared/components/dialog/FormDialog'
import { PasswordInput } from '../../../shared/components/PasswordInput'
import { ViewUserDialog } from './dialog/UserDialogs'

const empty = { firstName: '', lastName: '', email: '', password: '' }

type UserFormProps = { user?: User; onClose: () => void; onSaved: (message: string) => void }

// Sirve para crear (sin user) y para editar (con user)
function UserForm({ user, onClose, onSaved }: UserFormProps) {
  const roles = useList<Role>('/roles?limit=100')
  const areas = useList<Area>('/areas?limit=100')
  const [form, setForm] = useState(
    user ? { firstName: user.firstName, lastName: user.lastName, email: user.email, password: '' } : empty,
  )
  const [roleId, setRoleId] = useState(user ? String(user.role.id) : '')
  const [areaId, setAreaId] = useState(user?.area?.id ?? '')
  const [managed, setManaged] = useState<string[]>(user?.managedAreas.map((m) => m.area.id) ?? [])
  // Las áreas inactivas solo aparecen si el usuario ya las tenía, para poder quitarlas
  const active = areas.items.filter((a) => a.isActive || a.id === areaId || managed.includes(a.id))
  const { save, saving, error } = useSave()
  const role = roles.items.find((r) => r.id === Number(roleId))

  const submit = async () => {
    const { password, ...profile } = form
    const body = {
      ...profile,
      roleId: Number(roleId),
      areaId: role?.requiresArea ? areaId : undefined,
      managedAreaIds: role?.managesAreas ? managed : undefined,
    }
    // La contraseña solo se envía al crear
    const r = user
      ? await save<User>(`/users/${user.id}`, 'PATCH', body)
      : await save<User>('/users', 'POST', { ...body, password })
    if (r) onSaved(`${r.message}: ${r.data.username}`)
  }

  const field = (key: keyof typeof empty, label: string, type: string, min: number, max: number) => (
    <label>{label}
      <input type={type} required minLength={min} maxLength={max} autoComplete="off"
        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  )

  return (
    <FormDialog title={user ? 'Editar usuario' : 'Crear usuario'} saving={saving} error={error || roles.error || areas.error} onClose={onClose} onSubmit={submit}>
      {field('firstName', 'Nombres', 'text', 1, 80)}
      {field('lastName', 'Apellidos', 'text', 1, 80)}
      {field('email', 'Correo', 'email', 3, 254)}
      {!user && (
        <PasswordInput label="Contraseña" required minLength={10} maxLength={128} autoComplete="new-password"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      )}
      <label>Rol
        <select required value={roleId} onChange={(e) => { setRoleId(e.target.value); setAreaId(''); setManaged([]) }}>
          <option value="">Selecciona un rol</option>
          {roles.items.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </label>
      {role?.requiresArea && (
        <label>Área
          <select required value={areaId} onChange={(e) => setAreaId(e.target.value)}>
            <option value="">Selecciona un área</option>
            {active.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </label>
      )}
      {role?.managesAreas && (
        <fieldset>
          <legend>Áreas gestionadas</legend>
          {active.map((a) => (
            <label className="check" key={a.id}>
              <input type="checkbox" checked={managed.includes(a.id)}
                onChange={(e) => setManaged(e.target.checked ? [...managed, a.id] : managed.filter((id) => id !== a.id))} />
              {a.name}
            </label>
          ))}
        </fieldset>
      )}
    </FormDialog>
  )
}

export function UsersPage() {
  const [page, setPage] = useState(1)
  const list = useList<User>(`/users?page=${page}&limit=10`)
  const [dialog, setDialog] = useState<{ user?: User } | null>(null)
  const [notice, setNotice] = useState('')
  const [viewId, setViewId] = useState('')
  const toggle = useSave()

  const done = (message: string) => {
    setDialog(null)
    setNotice(message)
    list.reload()
  }

  const changeStatus = async (u: User) => {
    setNotice('')
    const r = await toggle.save(`/users/${u.id}`, 'PATCH', { isActive: !u.isActive })
    if (r) done(r.message)
  }

  return (
    <>
      <DataTable
        title="Usuarios" createLabel="Crear usuario" onCreate={() => setDialog({})}
        list={list} page={page} onPageChange={setPage} notice={toggle.error || notice}
        columns={[
          { header: 'Nombre', render: (u) => `${u.firstName} ${u.lastName}` },
          { header: 'Usuario', render: (u) => u.username },
          { header: 'Correo', render: (u) => u.email },
          { header: 'Rol', render: (u) => u.role.name },
          { header: 'Área', render: (u) => u.area?.name ?? (u.managedAreas.map((m) => m.area.name).join(', ') || 'Sin área') },
          { header: 'Estado', render: (u) => (u.isActive ? 'Activo' : 'Inactivo') },
          { header: 'Acciones', render: (u) => (
            <div className="row">
              <button type="button" onClick={() => setViewId(u.id)}>Ver</button>
              <button type="button" onClick={() => setDialog({ user: u })}>Editar</button>
              <button type="button" disabled={toggle.saving} onClick={() => changeStatus(u)}>
                {u.isActive ? 'Desactivar' : 'Activar'}
              </button>
            </div>
          ) },
        ]}
      />
      {dialog && <UserForm user={dialog.user} onClose={() => setDialog(null)} onSaved={done} />}
      {viewId && <ViewUserDialog userId={viewId} onClose={() => setViewId('')} />}
    </>
  )
}