import type { ComponentType } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'

import { ModulePlaceholder } from '../components/feedback/ModulePlaceholder'

import { pendingModules } from '../constants/modules'

import { Alerts } from '../features/alerts/Alerts'
import { Automation } from '../features/automation/Automation'
import { Background } from '../features/background/Background'
import { Benchmarks } from '../features/benchmarks/Benchmark'
import { Diagnostics } from '../features/diagnostics/Diagnostics'
import { Events } from '../features/events/Events'
import { Hardware } from '../features/hardware/Hardware'
import { HistoryAnalytics } from '../features/history/History'
import { NetworkMonitor } from '../features/network/Network'
import { Overview } from '../features/overview/Overview'
import { Performance } from '../features/performance/Performance'
import { Plugins } from '../features/plugins/Plugins'
import { Processes } from '../features/processes/Processes'
import { Profiles } from '../features/profiles/Profiles'
import { Reports } from '../features/reports/Reports'
import { ServicesManager } from '../features/services/Services'
import { Settings } from '../features/settings/Settings'
import { StartupManager } from '../features/startup/Startup'
import { StorageManager } from '../features/storage/Storage'
import { Terminal } from '../features/terminal/Terminal'

import { MainLayout } from '../layouts/MainLayout'

const pages: Record<string, ComponentType> = {
  performance: Performance,
  processes: Processes,
  hardware: Hardware,
  storage: StorageManager,
  network: NetworkMonitor,
  services: ServicesManager,
  startup: StartupManager,
  alerts: Alerts,
  history: HistoryAnalytics,
  automation: Automation,
  plugins: Plugins,
  terminal: Terminal,
  diagnostics: Diagnostics,
  benchmarks: Benchmarks,
  events: Events,
  background: Background,
  reports: Reports,
  profiles: Profiles,
  settings: Settings,
}

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Overview />} />
          {pendingModules.map(({ path, label }) => {
            const Page = pages[path]
            return (
              <Route key={path} path={path} element={Page ? <Page /> : <ModulePlaceholder title={label} />} />
            )
          })}
        </Route>
      </Routes>
    </HashRouter>
  )
}