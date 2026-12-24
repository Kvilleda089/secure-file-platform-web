import { useEffect, useState } from 'react'
import type { ApiResponse } from './types/type'

export async function api<T>(path: string, method = 'GET', body?: unknown) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json) throw new Error([json?.message ?? 'No se pudo conectar con la API'].flat().join('. '))
  return json as ApiResponse<T>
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