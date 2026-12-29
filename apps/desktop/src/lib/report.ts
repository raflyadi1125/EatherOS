import type { Snapshot } from '../types/metrics'

export const reportMetrics = ['cpu', 'ram', 'gpu', 'disk'] as const

export function summarize(data: Snapshot[]) {
  return reportMetrics.map((key) => {
    const values = data.map((item) => item[key])
    return {
      name: key.toUpperCase(),
      average: values.reduce((total, value) => total + value, 0) / values.length,
      max: Math.max(...values),
    }
  })
}

export function toHtml(data: Snapshot[]) {
  const rows = summarize(data)
    .map((row) => `<tr><td>${row.name}</td><td>${row.average.toFixed(1)}%</td><td>${row.max.toFixed(1)}%</td></tr>`)
    .join('')

  return `<!doctype html><meta charset="utf-8"><title>Laporan AetherOS</title>
<h1>Laporan AetherOS</h1><p>Dibuat ${new Date().toLocaleString('id-ID')}, ${data.length} data.</p>
<table border="1" cellpadding="8"><tr><th>Metrik</th><th>Rata-rata</th><th>Maksimum</th></tr>${rows}</table>`
}