import { useState } from 'react'
import { api } from './secured-file-platform-api.client'

export function useSave() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  /** Ejecuta cualquier petición controlando el estado de carga y el error */
  async function run<T>(request: () => Promise<T>) {
    setSaving(true)
    setError('')
    try {
      return await request()
    } catch (e) {
      setError((e as Error).message)
      return null
    } finally {
      setSaving(false)
    }
  }

  const save = <T,>(path: string, method: string, body?: unknown) => run(() => api<T>(path, method, body))

  return { save, run, saving, error }
}