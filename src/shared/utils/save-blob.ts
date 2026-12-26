export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // Se libera después, para no cortar la descarga
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}