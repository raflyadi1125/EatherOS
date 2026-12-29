import { useState } from 'react'
import { initialPlugins, type Plugin } from '../../services/plugins'

export function Plugins() {
  const [plugins, setPlugins] = useState(initialPlugins)

  const update = (id: string, change: Partial<Plugin>) =>
    setPlugins((current) => current.map((item) => (item.id === id ? { ...item, ...change } : item)))

  function install({ id, name, permissions }: Plugin) {
    if (window.confirm(`Pasang ${name}? Izin yang diminta: ${permissions.join(', ')}.`)) {
      update(id, { installed: true, enabled: true })
    }
  }

  return (
    <div className="max-w-5xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Plugins</h1>
        <p className="text-sm text-muted">Simulasi, belum ada plugin yang benar-benar dijalankan.</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {plugins.map((plugin) => (
          <section key={plugin.id} className="card-3d space-y-3 p-5">
            <div>
              <h2 className="text-lg font-semibold">{plugin.name}</h2>
              <p className="text-sm text-muted">Versi {plugin.version}</p>
              <p className="text-sm text-muted">Izin: {plugin.permissions.join(', ')}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {!plugin.installed ? (
                <button className="button-3d px-3 py-1" onClick={() => install(plugin)}>
                  Pasang
                </button>
              ) : (
                <>
                  <button className="button-3d px-3 py-1" onClick={() => update(plugin.id, { enabled: !plugin.enabled })}>
                    {plugin.enabled ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  {plugin.version !== plugin.latest && (
                    <button className="button-3d px-3 py-1" onClick={() => update(plugin.id, { version: plugin.latest })}>
                      Perbarui ke {plugin.latest}
                    </button>
                  )}
                </>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}