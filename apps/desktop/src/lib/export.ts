import type { Snapshot } from '../types/metrics'

const columns = ['time', 'cpu', 'ram', 'gpu', 'disk', 'netDown', 'netUp'] as const

export function toCsv(data: Snapshot[]) {
  const rows = data.map((item) => columns.map((column) => item[column]).join(','))
  return [columns.join(','), ...rows].join('\n')
}

export function downloadFile(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}