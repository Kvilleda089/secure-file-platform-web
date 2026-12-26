import { useState } from 'react'
import { useList } from '../../shared/api/secured-file-platform-api.client'
import type { AuditAction, AuditLog } from '../../shared/api/types/type'
import { DataTable } from '../../shared/components/DataTable'

const ACTIONS: Record<AuditAction, string> = {
  LOGIN: 'Inicio de sesión',
  LOGIN_FAILED: 'Inicio de sesión fallido',
  LOGOUT: 'Cierre de sesión',
  FILE_UPLOAD: 'Carga de archivo',
  FILE_DOWNLOAD: 'Vista o descarga de archivo',
  FILE_DELETE: 'Eliminación de archivo',
  ACCESS_DENIED: 'Acceso denegado',
}

const DETAILS: Record<string, string> = { BLOCKED: 'Bloqueado por intentos fallidos' }

export function AuditPage() {
  const [action, setAction] = useState('')
  const [page, setPage] = useState(1)
  const list = useList<AuditLog>(`/audit-logs?page=${page}&limit=10${action && `&action=${action}`}`)

  return (
    <DataTable
      title="Historial de acciones" list={list} page={page} onPageChange={setPage}
      filters={(
        <select className="search" aria-label="Filtrar por acción" value={action}
          onChange={(e) => { setAction(e.target.value); setPage(1) }}>
          <option value="">Todas las acciones</option>
          {Object.entries(ACTIONS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      )}
      columns={[
        { header: 'Fecha', render: (l) => new Date(l.createdAt).toLocaleString('es-GT') },
        { header: 'Acción', render: (l) => ACTIONS[l.action] },
        { header: 'Usuario', render: (l) => l.actorEmail ?? '—' },
        { header: 'Archivo', render: (l) => l.fileName ?? '—' },
        { header: 'IP', render: (l) => l.ipAddress },
        { header: 'Detalle', render: (l) => (l.detail ? DETAILS[l.detail] ?? l.detail : '—') },
      ]}
    />
  )
}