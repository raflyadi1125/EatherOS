import type { Snapshot } from '../../types/metrics'
import { formatPercent } from '../../lib/format'

export function ResourceList({ snapshot }: { snapshot: Snapshot }) {
  const resources = [
    { label: 'RAM', value: snapshot.ram },
    { label: 'GPU', value: snapshot.gpu },
    { label: 'Disk', value: snapshot.disk },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-3">
        {resources.map(({ label, value }) => (
          <div key={label} className="card-3d p-5">
            <p className="text-muted">{label}</p>
            <p className="text-3xl font-semibold tabular-nums">{formatPercent(value)}</p>
            <div className="mt-3 h-3 rounded-full bg-ink shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-b from-text to-steel transition-[width] duration-500"
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="card-3d p-5 tabular-nums">
        Network: unduh {snapshot.netDown.toFixed(1)} MB/s, unggah {snapshot.netUp.toFixed(1)} MB/s
      </p>
    </div>
  )
}