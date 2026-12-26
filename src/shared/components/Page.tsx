export function Page({ page, lastPage, onChange }: { page: number; lastPage: number; onChange: (page: number) => void }) {
  return (
    <div className="row">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>Anterior</button>
      <span>Página {page} de {lastPage}</span>
      <button type="button" disabled={page >= lastPage} onClick={() => onChange(page + 1)}>Siguiente</button>
    </div>
  )
}
