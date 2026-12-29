import { useMetrics } from '../../stores/metrics'
import { useMonitoring } from '../../stores/monitoring'

export function Background() {
  const { running, intervalMs, notify } = useMonitoring()
  const latest = useMetrics((state) => state.history.at(-1))

  async function toggleNotify() {
    if (notify) return useMonitoring.setState({ notify: false })
    const permission = await Notification.requestPermission()
    useMonitoring.setState({ notify: permission === 'granted' })
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Background Monitoring</h1>

      <section className="card-3d space-y-4 p-5">
        <p className="flex items-center gap-3">
          <span className={`size-3 rounded-full ${running ? 'animate-pulse bg-text' : 'bg-steel'}`} />
          {running ? 'Pemantauan berjalan' : 'Pemantauan dijeda'}
        </p>
        <p className="text-sm text-muted">
          Data terakhir: {latest ? new Date(latest.time).toLocaleTimeString('id-ID') : 'belum ada'}
        </p>

        <label className="block">
          Interval:{' '}
          <select
            value={intervalMs}
            onChange={(event) => useMonitoring.setState({ intervalMs: Number(event.target.value) })}
            className="rounded-lg border border-steel bg-ink px-3 py-2"
          >
            {[250, 500, 1000, 2000, 5000].map((ms) => (
              <option key={ms} value={ms}>{ms} ms</option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap gap-3">
          <button className="button-3d px-4 py-2" onClick={() => useMonitoring.setState({ running: !running })}>
            {running ? 'Jeda' : 'Lanjutkan'}
          </button>
          <button className="button-3d px-4 py-2" onClick={toggleNotify}>
            {notify ? 'Matikan notifikasi' : 'Aktifkan notifikasi'}
          </button>
        </div>
      </section>
    </div>
  )
}