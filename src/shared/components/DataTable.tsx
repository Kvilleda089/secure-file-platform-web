import type { ReactNode } from 'react'
import { Page } from './Page'

export type Column<T> = { header: string; render: (row: T) => ReactNode }

type Props<T> = {
  title: string
  createLabel?: string
  onCreate?: () => void
  columns: Column<T>[]
  list: { items: T[]; lastPage: number; loading: boolean; error: string }
  page: number
  onPageChange: (page: number) => void
  notice?: string
  filters?: ReactNode
}

export function DataTable<T extends { id: string | number }>(props: Props<T>) {
  const { title, createLabel, onCreate, columns, list, page, onPageChange, notice, filters } = props
  return (
    <section>
      <div className="toolbar">
        <h2>{title}</h2>
        {onCreate && <button type="button" onClick={onCreate}>{createLabel}</button>}
      </div>
      {filters}
      <p role="status">{notice || list.error}</p>
      {list.loading ? <p>Cargando…</p> : (
        <table>
          <thead><tr>{columns.map((c) => <th key={c.header}>{c.header}</th>)}</tr></thead>
          <tbody>
            {list.items.map((row) => (
              <tr key={row.id}>{columns.map((c) => <td key={c.header}>{c.render(row)}</td>)}</tr>
            ))}
            {!list.items.length && <tr><td colSpan={columns.length}>Sin registros</td></tr>}
          </tbody>
        </table>
      )}
      <Page page={page} lastPage={list.lastPage} onChange={onPageChange} />
    </section>
  )
}