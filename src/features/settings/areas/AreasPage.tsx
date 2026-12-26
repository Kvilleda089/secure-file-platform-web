import { useState } from 'react'
import { useList } from '../../../shared/api/secured-file-platform-api.client'
import type { Area } from '../../../shared/api/types/type'
import { useSave } from '../../../shared/api/useSave'
import { DataTable } from '../../../shared/components/DataTable'
import { FormDialog } from '../../../shared/components/dialog/FormDialog'

function AreaForm({ area, onClose, onSaved }: { area?: Area; onClose: () => void; onSaved: (message: string) => void }) {
  const [name, setName] = useState(area?.name ?? '')
  const { save, saving, error } = useSave()

  const submit = async () => {
    const r = await save(area ? `/areas/${area.id}` : '/areas', area ? 'PATCH' : 'POST', { name: name.trim() })
    if (r) onSaved(r.message)
  }

  return (
    <FormDialog title={area ? 'Renombrar área' : 'Crear área'} saving={saving} error={error} onClose={onClose} onSubmit={submit}>
      <label>Nombre<input required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} /></label>
    </FormDialog>
  )
}

export function AreasPage() {
  const [page, setPage] = useState(1)
  const list = useList<Area>(`/areas?page=${page}&limit=10`)
  const [dialog, setDialog] = useState<{ area?: Area } | null>(null)
  const [notice, setNotice] = useState('')
  const toggle = useSave()

  const done = (message: string) => {
    setDialog(null)
    setNotice(message)
    list.reload()
  }
  const changeStatus = async (a: Area) => {
    const r = await toggle.save(`/areas/${a.id}`, 'PATCH', { isActive: !a.isActive })
    if (r) done(r.message)
  }

  return (
    <>
      <DataTable
        title="Áreas" createLabel="Crear área" onCreate={() => setDialog({})}
        list={list} page={page} onPageChange={setPage} notice={toggle.error || notice}
        columns={[
          { header: 'Área', render: (a) => a.name },
          { header: 'Estado', render: (a) => (a.isActive ? 'Activa' : 'Inactiva') },
          { header: 'Acciones', render: (a) => (
            <div className="row">
              <button type="button" onClick={() => setDialog({ area: a })}>Renombrar</button>
              <button type="button" onClick={() => changeStatus(a)}>{a.isActive ? 'Desactivar' : 'Activar'}</button>
            </div>
          ) },
        ]}
      />
      {dialog && <AreaForm area={dialog.area} onClose={() => setDialog(null)} onSaved={done} />}
    </>
  )
}