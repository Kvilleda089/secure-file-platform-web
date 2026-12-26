import { useEffect, useRef, type ReactNode, type SyntheticEvent } from 'react'

type Props = {
  title: string
  saving?: boolean
  error: string
  onClose: () => void
  onSubmit?: () => void
  children: ReactNode
  submitLabel?: string
}

export function FormDialog({ title, saving, error, onClose, onSubmit, children, submitLabel = 'Guardar' }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => ref.current?.showModal(), [])

  const submit = (e: SyntheticEvent) => {
    e.preventDefault()
    onSubmit?.()
  }

  return (
    <dialog ref={ref} onClose={onClose}>
      <form onSubmit={submit}>
        <h2>{title}</h2>
        {children}
        {error && <p role="alert">{error}</p>}
        <div className="row">
          <button type="button" onClick={onClose}>{onSubmit ? 'Cancelar' : 'Cerrar'}</button>
          {onSubmit && <button disabled={saving}>{submitLabel}</button>}
        </div>
      </form>
    </dialog>
  )
}