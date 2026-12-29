import { HashRouter, Route, Routes } from 'react-router-dom'
import { ModulePlaceholder } from './components/ModulePlaceholder'
import { MainLayout } from './layouts/MainLayout'

import { Overview } from './pages/overview/Overview'
import { Performance } from './pages/performance/Performance'
import { Processes } from './pages/processes/Processes'
import { Hardware } from './pages/hardware/Hardware'
import { StorageManager } from './pages/storage/Storage'

import { pendingModules } from './utils/modules'

const pages: Record<string, React.ComponentType> = {
  performance: Performance,
  processes: Processes,
  hardware: Hardware,
  storage: StorageManager,
}

export function App() {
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