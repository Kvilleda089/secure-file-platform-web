import { useState } from 'react'
import { useList } from '../../../shared/api/secured-file-platform-api.client'
import type { Role } from '../../../shared/api/types/type'
import { useSave } from '../../../shared/api/useSave'
import { DataTable } from '../../../shared/components/DataTable'
import { FormDialog } from '../../../shared/components/dialog/FormDialog'

const empty = { code: '', name: '', hierarchyLevel: 1, requiresArea: false, managesAreas: false }

function RoleForm({ role, onClose, onSaved }: { role?: Role; onClose: () => void; onSaved: (message: string) => void }) {
  const [form, setForm] = useState(role ?? empty)
  const { save, saving, error } = useSave()

  const submit = async () => {
    const r = role
      ? await save(`/roles/${role.id}`, 'PATCH', { name: form.name })
      : await save('/roles', 'POST', form)
    if (r) onSaved(r.message)
  }

  return (
    <FormDialog title={role ? 'Renombrar rol' : 'Crear rol'} saving={saving} error={error} onClose={onClose} onSubmit={submit}>
      <label>Nombre<input required minLength={3} maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
      {!role && (
        <>
          <label>Código<input required pattern="[A-Z_]{3,30}" title="3 a 30 mayúsculas o guion bajo" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} /></label>
          <label>Nivel<input type="number" required min={1} max={10} value={form.hierarchyLevel} onChange={(e) => setForm({ ...form, hierarchyLevel: Number(e.target.value) })} /></label>
          <label className="check"><input type="checkbox" checked={form.requiresArea} onChange={(e) => setForm({ ...form, requiresArea: e.target.checked })} />Requiere área</label>
          <label className="check"><input type="checkbox" checked={form.managesAreas} onChange={(e) => setForm({ ...form, managesAreas: e.target.checked })} />Gestiona áreas</label>
        </>
      )}
    </FormDialog>
  )
}

export function RolesPage() {
  const [page, setPage] = useState(1)
  const list = useList<Role>(`/roles?page=${page}&limit=10`)
  const [dialog, setDialog] = useState<{ role?: Role } | null>(null)
  const [notice, setNotice] = useState('')

  const done = (message: string) => {
    setDialog(null)
    setNotice(message)
    list.reload()
  }

  return (
    <>
      <DataTable
        title="Roles" createLabel="Crear rol" onCreate={() => setDialog({})}
        list={list} page={page} onPageChange={setPage} notice={notice}
        columns={[
          { header: 'Código', render: (r) => r.code },
          { header: 'Nombre', render: (r) => r.name },
          { header: 'Nivel', render: (r) => r.hierarchyLevel },
          { header: 'Requiere área', render: (r) => (r.requiresArea ? 'Sí' : 'No') },
          { header: 'Gestiona áreas', render: (r) => (r.managesAreas ? 'Sí' : 'No') },
          { header: 'Acciones', render: (r) => <button type="button" onClick={() => setDialog({ role: r })}>Renombrar</button> },
        ]}
      />
      {dialog && <RoleForm role={dialog.role} onClose={() => setDialog(null)} onSaved={done} />}
    </>
  )
}