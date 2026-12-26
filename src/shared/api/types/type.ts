export type Role = {
  id: number
  code: string
  name: string
  hierarchyLevel: number
  requiresArea: boolean
  managesAreas: boolean
}

export type Area = {
  id: string
  name: string
  isActive: boolean
}

export type User = {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  isActive: boolean
  role: { id: number; name: string }
  area: { id: string; name: string } | null
  managedAreas: { area: { id: string; name: string } }[]
  createdAt: string
}

export type ApiResponse<T> = {
  statusCode: number
  message: string
  data: T
  pagination?: { lastPage: number }
}

export type SessionUser = { 
  id: string
  firstName: string
  lastName: string
  role: { code: string; hierarchyLevel: number }
  managedAreaIds: string[]
}

export type FileItem = {
  id: string
  originalName: string
  mimeType: string
  sizeBytes: number
  createdAt: string
  area: { id: string; name: string } | null
  uploadedBy: { id: string; firstName: string; lastName: string }
}

export type AuditAction =
  | 'LOGIN' | 'LOGIN_FAILED' | 'LOGOUT'
  | 'FILE_UPLOAD' | 'FILE_DOWNLOAD' | 'FILE_DELETE' | 'ACCESS_DENIED'

export type AuditLog = {
  id: string
  createdAt: string
  action: AuditAction
  actorEmail: string | null
  fileName: string | null
  ipAddress: string
  detail: string | null
}