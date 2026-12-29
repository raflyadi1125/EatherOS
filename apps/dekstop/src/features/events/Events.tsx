import { useState } from 'react'
import { categories, useEvents, type Category } from '../../stores/events'

export function Events() {
  const events = useEvents((state) => state.events)
  const [filter, setFilter] = useState<Category | 'Semua'>('Semua')
  const visible = events.filter((event) => filter === 'Semua' || event.category === filter)

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Events</h1>

      <div className="flex flex-wrap gap-3">
        {(['Semua', ...categories] as const).map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`button-3d px-3 py-1 ${filter === name ? 'ring-2 ring-muted' : ''}`}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="card-3d divide-y divide-line p-5">
        {visible.length === 0 && <li className="text-muted">Belum ada event di kategori ini.</li>}
        {visible.map((event) => (
          <li key={event.id} className="flex gap-4 py-2 text-sm">
            <time className="text-muted tabular-nums">{new Date(event.time).toLocaleTimeString('id-ID')}</time>
            <span className="w-24 text-muted">{event.category}</span>
            <span className="flex-1">{event.message}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}