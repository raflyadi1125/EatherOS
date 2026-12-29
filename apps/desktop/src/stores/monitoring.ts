import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { HISTORY_LIMIT, SAMPLING_MS } from '../constants/config'
import { useAlerts } from './alerts'

interface MonitoringState {
  running: boolean
  intervalMs: number
  historyLimit: number
  notify: boolean
  startWithWindows: boolean
  minimizeToTray: boolean
}

export const useMonitoring = create<MonitoringState>()(
  persist(
    (): MonitoringState => ({
      running: true,
      intervalMs: SAMPLING_MS,
      historyLimit: HISTORY_LIMIT,
      notify: false,
      startWithWindows: false,
      minimizeToTray: false,
    }),
    {
      name: 'aetheros-settings',
      // Status jeda tidak disimpan.
      partialize: ({ running: _running, ...saved }) => saved,
    },
  ),
)

useAlerts.subscribe((state, previous) => {
  if (!useMonitoring.getState().notify) return

  for (const alert of state.alerts) {
    if (!previous.alerts.some((old) => old.id === alert.id)) {
      new Notification('AetherOS', {
        body: `${alert.metric.toUpperCase()} mencapai ${alert.value.toFixed(0)}%`,
      })
    }
  }
})