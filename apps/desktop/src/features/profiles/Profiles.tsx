import { profiles, type Profile } from '../../constants/profiles'
import { alertMetrics, useAlerts } from '../../stores/alerts'
import { useMonitoring } from '../../stores/monitoring'

export function Profiles() {
  const intervalMs = useMonitoring((state) => state.intervalMs)
  const thresholds = useAlerts((state) => state.thresholds)

  const isActive = (profile: Profile) =>
    profile.intervalMs === intervalMs &&
    alertMetrics.every((metric) => profile.thresholds[metric] === thresholds[metric])

  function apply(profile: Profile) {
    useMonitoring.setState({ intervalMs: profile.intervalMs })
    useAlerts.setState({ thresholds: profile.thresholds })
  }

  return (
    <div className="max-w-5xl space-y-6">
      <h1 className="text-2xl font-semibold">Profiles</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profiles.map((profile) => (
          <section key={profile.name} className="card-3d space-y-3 p-5">
            <h2 className="text-lg font-semibold">{profile.name}</h2>
            <p className="text-sm text-muted">Interval {profile.intervalMs} ms</p>
            <p className="text-sm text-muted">
              {alertMetrics.map((m) => `${m.toUpperCase()} ${profile.thresholds[m]}%`).join(', ')}
            </p>
            <button
              className="button-3d px-4 py-1 disabled:ring-2 disabled:ring-muted"
              disabled={isActive(profile)}
              onClick={() => apply(profile)}
            >
              {isActive(profile) ? 'Sedang dipakai' : 'Pakai'}
            </button>
          </section>
        ))}
      </div>
    </div>
  )
}