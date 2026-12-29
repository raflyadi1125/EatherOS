import { CpuChart } from '../../components/CpuChart'
import { CpuCores } from '../../components/CpuCores'
import { ResourceList } from '../../components/ResourceList'
import { useMetrics } from '../../stores/metrics'
import { formatPercent, formatUptime } from '../../utils/format'

export function Overview() {
  const history = useMetrics((state) => state.history)
  const latest = history.at(-1)

  if (!latest) return <p className="text-muted">Menunggu data pertama…</p>

  return (
    <div className="max-w-5xl space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Overview</h1>
        <p className="flex items-center gap-2 text-sm text-muted">
          <span className="size-2 animate-pulse rounded-full bg-text" />
          Menyala {formatUptime(latest.uptime)}, {latest.processes} proses berjalan. Data simulasi.
        </p>
      </header>

      <section className="card-3d p-5">
        <h2 className="mb-3">CPU {formatPercent(latest.cpu)}</h2>
        <CpuCores cores={latest.cores} />
      </section>

      <section className="card-3d p-5">
        <CpuChart history={history} />
      </section>

      <ResourceList snapshot={latest} />
    </div>
  )
}