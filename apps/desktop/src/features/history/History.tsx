import { MetricChart } from '../../components/charts/MetricChart'
import { useMetrics } from '../../stores/metrics'
import { downloadFile, toCsv } from '../../lib/export'

const metrics = ['cpu', 'ram', 'gpu', 'disk'] as const

export function HistoryAnalytics() {
  const history = useMetrics((state) => state.history)

  if (history.length === 0) return <p className="text-muted">Menunggu data pertama…</p>

  const summary = metrics.map((key) => {
    const values = history.map((item) => item[key])
    return {
      key,
      average: values.reduce((total, value) => total + value, 0) / values.length,
      min: Math.min(...values),
      max: Math.max(...values),
    }
  })

  return (
    <div className="max-w-5xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">History</h1>
        <div className="flex gap-3">
          <button className="button-3d px-3 py-1" onClick={() => downloadFile('aetheros.csv', toCsv(history), 'text/csv')}>
            Ekspor CSV
          </button>
          <button className="button-3d px-3 py-1" onClick={() => downloadFile('aetheros.json', JSON.stringify(history, null, 2), 'application/json')}>
            Ekspor JSON
          </button>
        </div>
      </header>

      <div className="grid gap-5 sm:grid-cols-4">
        {summary.map(({ key, average, min, max }) => (
          <div key={key} className="card-3d p-4 tabular-nums">
            <p className="text-muted">{key.toUpperCase()} rata-rata</p>
            <p className="text-3xl font-semibold">{average.toFixed(0)}%</p>
            <p className="text-sm text-muted">Min {min.toFixed(0)}%, maks {max.toFixed(0)}%</p>
          </div>
        ))}
      </div>

      <MetricChart title="CPU" unit="%" max={100} data={history} series={[{ key: 'cpu', name: 'CPU' }]} />
      <MetricChart title="RAM" unit="%" max={100} data={history} series={[{ key: 'ram', name: 'RAM' }]} />
    </div>
  )
}