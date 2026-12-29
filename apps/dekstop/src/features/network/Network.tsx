import { useState } from 'react'
import { HardwareCard } from '../../components/ui/HardwareCard'
import { MetricChart } from '../../components/charts/MetricChart'
import { adapter, connections } from '../../services/network'
import { useMetrics } from '../../stores/metrics'

export function NetworkMonitor() {
  const history = useMetrics((state) => state.history)
  const [query, setQuery] = useState('')

  const visible = connections.filter((item) =>
    `${item.process} ${item.remote} ${item.state}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="max-w-5xl space-y-6">
      <h1 className="text-2xl font-semibold">Network</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <HardwareCard name="Adapter" details={adapter} />
        <MetricChart
          title="Lalu lintas"
          unit="MB/s"
          data={history.slice(-60)}
          series={[{ key: 'netDown', name: 'Unduh' }, { key: 'netUp', name: 'Unggah' }]}
        />
      </div>

      <section className="card-3d overflow-x-auto p-5">
        <h2 className="mb-3 text-lg font-semibold">Koneksi TCP</h2>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari proses, alamat, atau status"
          aria-label="Cari koneksi"
          className="mb-3 w-full rounded-lg border border-steel bg-ink px-4 py-2"
        />
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="p-2">Proses</th>
              <th>Lokal</th>
              <th>Tujuan</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id} className="border-t border-line hover:bg-line">
                <td className="p-2">{item.process}</td>
                <td>{item.local}</td>
                <td>{item.remote}</td>
                <td>{item.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="p-2 text-muted">Tidak ada koneksi yang cocok.</p>}
      </section>
    </div>
  )
}