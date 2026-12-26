import { useState } from 'react'
import { FormDialog } from './FormDialog';
import { FileDropzone } from '../FileDropzone';

export function UploadDialog({ onClose, onUpload }: { onClose: () => void; onUpload: (file: File) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  return (
    <FormDialog title="Cargar archivo" submitLabel="Cargar" error={error} onClose={onClose}
      onSubmit={() => (file ? onUpload(file) : setError('Selecciona un archivo'))}>
      <FileDropzone file={file} onChange={(f) => { setFile(f); setError('') }} />
    </FormDialog>
  )
}