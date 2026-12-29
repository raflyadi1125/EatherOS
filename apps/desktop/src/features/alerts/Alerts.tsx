import { alertMetrics, useAlerts } from '../../stores/alerts'
import { formatPercent } from '../../lib/format'

export function Alerts() {
  const { thresholds, alerts, setThreshold, markRead } = useAlerts()

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Alerts</h1>

      <section className="card-3d grid gap-4 p-5 sm:grid-cols-2">
        {alertMetrics.map((metric) => (
          <label key={metric} className="block">
            <span>Batas {metric.toUpperCase()}: {thresholds[metric]}%</span>
            <input
              type="range"
              min={10}
              max={99}
              value={thresholds[metric]}
              onChange={(event) => setThreshold(metric, Number(event.target.value))}
              className="w-full accent-muted"
            />
          </label>
        ))}
      </section>

      {alerts.length === 0 && <p className="text-muted">Belum ada peringatan.</p>}

      <ul className="space-y-4">
        {alerts.map((alert) => (
          <li key={alert.id} className={`card-3d flex items-center gap-4 p-4 ${alert.read ? 'opacity-50' : ''}`}>
            <div className="flex-1">
              <p className="font-semibold">
                {alert.metric.toUpperCase()} mencapai {formatPercent(alert.value)}
              </p>
              <p className="text-sm text-muted">{new Date(alert.time).toLocaleTimeString('id-ID')}</p>
            </div>
            {!alert.read && (
              <button className="button-3d px-3 py-1" onClick={() => markRead(alert.id)}>
                Tandai dibaca
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}