import { useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

import { modules } from '../constants/modules'

import { subscribe } from '../services/monitoring'

import { useAlerts } from '../stores/alerts'
import { useAutomation } from '../stores/automation'
import { useMetrics } from '../stores/metrics'
import { useMonitoring } from '../stores/monitoring'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-accent ${
    isActive ? 'button-3d text-text' : 'text-muted hover:text-text'
  }`

export function MainLayout() {
  const addSnapshot = useMetrics((state) => state.addSnapshot)
  const evaluate = useAlerts((state) => state.evaluate)
  const runRules = useAutomation((state) => state.runRules)
  const running = useMonitoring((state) => state.running)
  const intervalMs = useMonitoring((state) => state.intervalMs)

  useEffect(() => {
    if (!running) return

    return subscribe((snapshot) => {
      addSnapshot(snapshot)
      evaluate(snapshot)
      runRules(snapshot)
    }, intervalMs)
  }, [running, intervalMs, addSnapshot, evaluate, runRules])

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