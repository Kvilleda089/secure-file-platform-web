import { useEffect, useState } from 'react'
import type { ApiResponse } from './types/type'

const CONNECTION_ERROR = 'No se pudo conectar con la API'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

/** Hace la consulta y valida los errores. Solo se usa en este archivo */
async function request(path: string, init?: RequestInit) {
  const res = await fetch(`/api${path}`, init)

  // Sesión vencida o usuario desactivado mientras usaba la app
  if (res.status === 401 && !path.startsWith('/auth/')) window.location.assign('/401')

  if (!res.ok) {
    const json = await res.json().catch(() => null)
    throw new ApiError([json?.message ?? CONNECTION_ERROR].flat().join('. '), res.status)
  }
  return res
}

/** Para todo lo que responde JSON: listar, crear, editar, eliminar y cargar archivos */
export async function api<T>(path: string, method = 'GET', body?: unknown) {
  // Definimos Content-Type
  const isForm = body instanceof FormData
  const res = await request(path, {
    method,
    headers: body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  })
  const json = await res.json().catch(() => null)
  if (!json) throw new ApiError(CONNECTION_ERROR, res.status)
  return json as ApiResponse<T>
}

// metodo para ver y descargar archivo
export async function apiBlob(path: string) {
  const res = await request(path)
  return res.blob()
}

export function useList<T>(path: string) {
  const [items, setItems] = useState<T[]>([])
  const [lastPage, setLastPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let current = true
    api<T[]>(path)
      .then((r) => {
        if (!current) return
        setItems(r.data)
        setLastPage(r.pagination?.lastPage || 1)
        setError('')
      })
      .catch((e: Error) => current && setError(e.message))
      .finally(() => current && setLoading(false))
    return () => { current = false }
  }, [path, version])

  return { items, lastPage, loading, error, reload: () => setVersion((v) => v + 1) }
}