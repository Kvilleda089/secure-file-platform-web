import { useState } from 'react'

const TYPES = ['pdf', 'png', 'jpg', 'jpeg', 'docx', 'xlsx']
const MAX_MB = 20

type Props = { file: File | null; onChange: (file: File | null) => void }

export function FileDropzone({ file, onChange }: Props) {
  const [error, setError] = useState('')

  const pick = (next?: File) => {
    if (!next) return
    const ext = next.name.split('.').pop()?.toLowerCase() ?? ''
    const problem = !TYPES.includes(ext) ? 'Tipo de archivo no permitido'
      : next.size > MAX_MB * 1024 * 1024 ? `El archivo supera los ${MAX_MB} MB` : ''
    setError(problem)
    onChange(problem ? null : next)
  }

  return (
    <div>
      <label className="dropzone" onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]) }}>
        <strong>{file ? file.name : 'Arrastra un archivo o haz clic aquí'}</strong>
        <small>{TYPES.join(', ')} · máximo {MAX_MB} MB</small>
        <input type="file" accept={TYPES.map((t) => `.${t}`).join(',')} onChange={(e) => pick(e.target.files?.[0])} />
      </label>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}