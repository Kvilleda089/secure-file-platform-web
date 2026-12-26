import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { apiBlob, useList } from '../../shared/api/secured-file-platform-api.client'
import type { FileItem, SessionUser } from '../../shared/api/types/type'
import { useSave } from '../../shared/api/useSave'
import { DataTable } from '../../shared/components/DataTable'
import { FormDialog } from '../../shared/components/dialog/FormDialog'
import { UploadDialog } from '../../shared/components/dialog/UploadDialog'
import { saveBlob } from '../../shared/utils/save-blob'
import { PreviewDialog, type FilePreview } from './dialog/PreviewDialog'

const formatSize = (b: number) => (b < 1024 * 1024 ? `${Math.ceil(b / 1024)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`)

// El navegador solo puede mostrar PDF e imágenes
const canPreview = (f: FileItem) => f.mimeType === 'application/pdf' || f.mimeType.startsWith('image/')

// Administrador, dueño del archivo o gerente de esa área
const canDelete = (user: SessionUser, f: FileItem) =>
  user.role.hierarchyLevel >= 4
  || f.uploadedBy.id === user.id
  || (f.area !== null && user.managedAreaIds.includes(f.area.id))

export function FilesPage() {
  const user = useOutletContext<SessionUser>()

  // Listado
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const list = useList<FileItem>(`/files?page=${page}&limit=10&search=${encodeURIComponent(search.trim())}`)

  // Diálogos y mensajes
  const [uploading, setUploading] = useState(false)
  const [toDelete, setToDelete] = useState<FileItem | null>(null)
  const [preview, setPreview] = useState<FilePreview | null>(null)
  const [notice, setNotice] = useState('')

  // Peticiones
  const action = useSave() // cargar, ver y descargar
  const removal = useSave() // eliminar

  const refresh = (message: string) => {
    setNotice(message)
    setPage(1)
    list.reload()
  }

  const upload = async (file: File) => {
    setUploading(false)
    setNotice('Cargando archivo…')
    const body = new FormData()
    body.append('file', file)
    const r = await action.save('/files', 'POST', body)
    if (r) refresh(r.message)
  }

  const remove = async (f: FileItem) => {
    const r = await removal.save(`/files/${f.id}`, 'DELETE')
    if (!r) return
    setToDelete(null)
    refresh(r.message)
  }

  const download = async (f: FileItem) => {
    setNotice('')
    const blob = await action.run(() => apiBlob(`/files/${f.id}/download`))
    if (blob) saveBlob(blob, f.originalName)
  }

  const view = async (f: FileItem) => {
    setNotice('')
    const blob = await action.run(() => apiBlob(`/files/${f.id}/view`))
    if (blob) setPreview({ name: f.originalName, mimeType: f.mimeType, url: URL.createObjectURL(blob) })
  }

  const closePreview = () => {
    if (preview) URL.revokeObjectURL(preview.url)
    setPreview(null)
  }

  return (
    <>
      <DataTable
        title="Archivos" createLabel="Cargar archivo" onCreate={() => setUploading(true)}
        list={list} page={page} onPageChange={setPage} notice={action.error || notice}
        filters={<input type="search" className="search" aria-label="Buscar por nombre" placeholder="Buscar por nombre"
          value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />}
        columns={[
          { header: 'Nombre', render: (f) => f.originalName },
          { header: 'Dueño', render: (f) => `${f.uploadedBy.firstName} ${f.uploadedBy.lastName}` },
          { header: 'Área', render: (f) => f.area?.name ?? 'Sin área' },
          { header: 'Tamaño', render: (f) => formatSize(f.sizeBytes) },
          { header: 'Cargado', render: (f) => new Date(f.createdAt).toLocaleDateString('es-GT') },
          { header: 'Acciones', render: (f) => (
            <div className="row">
              {canPreview(f) && <button type="button" disabled={action.saving} onClick={() => view(f)}>Ver</button>}
              <button type="button" disabled={action.saving} onClick={() => download(f)}>Descargar</button>
              {canDelete(user, f) && <button type="button" onClick={() => setToDelete(f)}>Eliminar</button>}
            </div>
          ) },
        ]}
      />

      {uploading && <UploadDialog onClose={() => setUploading(false)} onUpload={upload} />}

      {toDelete && (
        <FormDialog title="Eliminar archivo" submitLabel="Eliminar" saving={removal.saving} error={removal.error}
          onClose={() => setToDelete(null)} onSubmit={() => remove(toDelete)}>
          <p>¿Eliminar <strong>{toDelete.originalName}</strong>? Dejará de estar disponible para todos.</p>
        </FormDialog>
      )}

      {preview && <PreviewDialog preview={preview} onClose={closePreview} />}
    </>
  )
}