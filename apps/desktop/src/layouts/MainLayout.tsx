import { useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { subscribe } from '../services/monitoring'
import { useMetrics } from '../stores/metrics'
import { modules } from '../utils/modules'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-accent ${
    isActive ? 'button-3d text-text' : 'text-muted hover:text-text'
  }`

export function MainLayout() {
  const addSnapshot = useMetrics((state) => state.addSnapshot)

  useEffect(() => subscribe(addSnapshot), [addSnapshot])

  return (
    <div className="flex h-screen flex-col md:flex-row">
      <nav className="flex shrink-0 gap-1 overflow-auto border-line p-3 max-md:border-b md:w-52 md:flex-col md:border-r">
        <p className="px-3 py-2 text-lg font-semibold">AetherOS</p>
        {modules.map(({ path, label }) => (
          <NavLink key={path} to={`/${path}`} end className={linkClass}>
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}