import { useState } from 'react'
import { initialServices } from '../../services/winServices'

export function ServicesManager() {
  const [items, setItems] = useState(initialServices)
  const [query, setQuery] = useState('')

  const visible = items.filter((item) =>
    `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()),
  )

  const setRunning = (name: string, running: boolean) =>
    setItems((current) => current.map((item) => (item.name === name ? { ...item, running } : item)))

  function stop(name: string) {
    if (window.confirm(`Hentikan layanan ${name}?`)) setRunning(name, false)
  }

  function restart(name: string) {
    if (!window.confirm(`Mulai ulang layanan ${name}?`)) return
    setRunning(name, false)
    setTimeout(() => setRunning(name, true), 800)
  }

  return (
    <div className="max-w-4xl space-y-5">
      <h1 className="text-2xl font-semibold">Services</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari layanan"
        aria-label="Cari layanan"
        className="w-full rounded-lg border border-steel bg-ink px-4 py-2"
      />

      <ul className="space-y-4">
        {visible.map(({ name, description, startup, running }) => (
          <li key={name} className="card-3d flex flex-wrap items-center gap-4 p-4">
            <span className={`size-3 rounded-full ${running ? 'animate-pulse bg-text' : 'bg-steel'}`} />
            <div className="flex-1">
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted">
                {description}. {running ? 'Berjalan' : 'Berhenti'}, {startup.toLowerCase()}.
              </p>
            </div>
            {running ? (
              <>
                <button className="button-3d px-3 py-1" onClick={() => restart(name)}>Restart</button>
                <button className="button-3d px-3 py-1" onClick={() => stop(name)}>Stop</button>
              </>
            ) : (
              <button
                className="button-3d px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={startup === 'Nonaktif'}
                onClick={() => setRunning(name, true)}
              >
                Start
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}