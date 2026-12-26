import { FormDialog } from '../../../shared/components/dialog/FormDialog'

export type FilePreview = { name: string; mimeType: string; url: string }

export function PreviewDialog({ preview, onClose }: { preview: FilePreview; onClose: () => void }) {
  const { name, mimeType, url } = preview

  return (
    <FormDialog title={name} error="" onClose={onClose}>
      {mimeType.startsWith('image/')
        ? <img className="preview" src={url} alt={name} />
        : <iframe className="preview" src={url} title={name} />}
    </FormDialog>
  )
}