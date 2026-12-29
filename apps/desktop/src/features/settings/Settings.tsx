import { useMonitoring } from '../../stores/monitoring'

const select = 'rounded-lg border border-steel bg-ink px-3 py-2'

export function Settings() {
  const settings = useMonitoring()

  async function setNotify(enabled: boolean) {
    const allowed = enabled && (await Notification.requestPermission()) === 'granted'
    useMonitoring.setState({ notify: allowed })
  }

  const toggles = [
    { label: 'Notifikasi peringatan', checked: settings.notify, change: setNotify },
    {
      label: 'Jalankan saat Windows menyala (menunggu Tauri)',
      checked: settings.startWithWindows,
      change: (value: boolean) => useMonitoring.setState({ startWithWindows: value }),
    },
    {
      label: 'Tetap di system tray saat ditutup (menunggu Tauri)',
      checked: settings.minimizeToTray,
      change: (value: boolean) => useMonitoring.setState({ minimizeToTray: value }),
    },
  ]

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>

      <section className="card-3d space-y-4 p-5">
        <label className="flex items-center justify-between gap-4">
          Interval pengambilan data
          <select className={select} value={settings.intervalMs}
            onChange={(event) => useMonitoring.setState({ intervalMs: Number(event.target.value) })}>
            {[250, 500, 1000, 2000, 5000].map((ms) => <option key={ms} value={ms}>{ms} ms</option>)}
          </select>
        </label>

        <label className="flex items-center justify-between gap-4">
          Riwayat yang disimpan
          <select className={select} value={settings.historyLimit}
            onChange={(event) => useMonitoring.setState({ historyLimit: Number(event.target.value) })}>
            {[60, 300, 600].map((count) => <option key={count} value={count}>{count} data</option>)}
          </select>
        </label>

        {toggles.map(({ label, checked, change }) => (
          <label key={label} className="flex items-center justify-between gap-4">
            {label}
            <input type="checkbox" className="size-5 accent-muted" checked={checked}
              onChange={(event) => change(event.target.checked)} />
          </label>
        ))}
      </section>
    </div>
  )
}