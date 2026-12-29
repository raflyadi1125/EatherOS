import { useState } from 'react'
import { initialStartupApps } from '../../services/startup'

export function StartupManager() {
  const [apps, setApps] = useState(initialStartupApps)
  const active = apps.filter((app) => app.enabled).length

  const toggle = (name: string) =>
    setApps((current) =>
      current.map((app) => (app.name === name ? { ...app, enabled: !app.enabled } : app)),
    )

  return (
    <div className="max-w-4xl space-y-5">
      <header>
        <h1 className="text-2xl font-semibold">Startup</h1>
        <p className="text-sm text-muted">
          {active} dari {apps.length} aplikasi aktif saat Windows menyala.
        </p>
      </header>

      <ul className="space-y-4">
        {apps.map(({ name, source, impact, enabled }) => (
          <li key={name} className="card-3d flex items-center gap-4 p-4">
            <div className="flex-1">
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted">
                {source}. Dampak: {impact?.toLowerCase() ?? 'tidak tersedia'}.
              </p>
            </div>
            <button
              role="switch"
              aria-checked={enabled}
              aria-label={`Aktifkan ${name} saat startup`}
              onClick={() => toggle(name)}
              className={`h-8 w-14 cursor-pointer rounded-full p-1 shadow-inner transition-colors ${
                enabled ? 'bg-steel' : 'bg-ink'
              }`}
            >
              <span
                className={`block size-6 rounded-full bg-text shadow-md transition-transform ${
                  enabled ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}