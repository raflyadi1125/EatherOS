import { useState } from 'react'
import { downloadFile, toCsv } from '../../lib/export'
import { summarize, toHtml } from '../../lib/report'
import { useMetrics } from '../../stores/metrics'

export function Reports() {
  const history = useMetrics((state) => state.history)
  const [minutes, setMinutes] = useState(1)
  const data = history.slice(-minutes * 60)

  if (data.length === 0) return <p className="text-muted">Menunggu data pertama…</p>

  function printReport() {
    const page = window.open('', '_blank')
    if (!page) return
    page.document.write(toHtml(data))
    page.document.close()
    page.print()
  }

  const actions = [
    { label: 'CSV', run: () => downloadFile('laporan.csv', toCsv(data), 'text/csv') },
    { label: 'JSON', run: () => downloadFile('laporan.json', JSON.stringify(data, null, 2), 'application/json') },
    { label: 'HTML', run: () => downloadFile('laporan.html', toHtml(data), 'text/html') },
    { label: 'Cetak / PDF', run: printReport },
  ]

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Reports</h1>

      <section className="card-3d space-y-4 p-5">
        <label className="block">
          Rentang:{' '}
          <select
            value={minutes}
            onChange={(event) => setMinutes(Number(event.target.value))}
            className="rounded-lg border border-steel bg-ink px-3 py-2"
          >
            {[1, 5, 10].map((value) => (
              <option key={value} value={value}>{value} menit terakhir</option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap gap-3">
          {actions.map(({ label, run }) => (
            <button key={label} className="button-3d px-4 py-2" onClick={run}>{label}</button>
          ))}
        </div>
      </section>

      <table className="card-3d w-full text-left tabular-nums">
        <thead className="text-muted">
          <tr>
            <th className="p-3">Metrik</th>
            <th>Rata-rata</th>
            <th>Maksimum</th>
          </tr>
        </thead>
        <tbody>
          {summarize(data).map((row) => (
            <tr key={row.name} className="border-t border-line">
              <td className="p-3">{row.name}</td>
              <td>{row.average.toFixed(1)}%</td>
              <td>{row.max.toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}