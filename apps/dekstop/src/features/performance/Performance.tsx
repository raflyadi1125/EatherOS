import { useState } from 'react'
import { MetricChart } from '../../components/charts/MetricChart'
import { useMetrics } from '../../stores/metrics'

const ranges = [30, 60]

export function Performance() {
  const history = useMetrics((state) => state.history)
  const [range, setRange] = useState(60)
  const data = history.slice(-range)

  return (
    <div className="max-w-5xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Performance</h1>
        <div className="flex gap-2">
          {ranges.map((seconds) => (
            <button
              key={seconds}
              aria-pressed={range === seconds}
              onClick={() => setRange(seconds)}
              className={`button-3d px-3 py-1 text-sm ${range === seconds ? 'ring-2 ring-muted' : ''}`}
            >
              {seconds} detik
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <MetricChart title="CPU" unit="%" max={100} data={data} series={[{ key: 'cpu', name: 'Pakai' }]} />
        <MetricChart title="RAM" unit="%" max={100} data={data} series={[{ key: 'ram', name: 'Pakai' }]} />
        <MetricChart title="GPU" unit="%" max={100} data={data} series={[{ key: 'gpu', name: 'Pakai' }]} />
        <MetricChart title="Disk" unit="%" max={100} data={data} series={[{ key: 'disk', name: 'Pakai' }]} />
      </div>

      <MetricChart
        title="Network"
        unit="MB/s"
        data={data}
        series={[{ key: 'netDown', name: 'Unduh' }, { key: 'netUp', name: 'Unggah' }]}
      />
    </div>
  )
}