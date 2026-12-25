import { useState } from 'react'
import { api } from './secured-file-platform-api.client'

export function useSave() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function save<T>(path: string, method: string, body: unknown) {
    setSaving(true)
    setError('')
    try {
      return await api<T>(path, method, body)
    } catch (e) {
      setError((e as Error).message)
      return null
    } finally {
      setSaving(false)
    }
  }

  return { save, saving, error }
}