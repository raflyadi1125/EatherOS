import { create } from 'zustand'
import type { Snapshot } from '../types/metrics'

export const alertMetrics = ['cpu', 'ram', 'gpu', 'disk'] as const
export type AlertMetric = (typeof alertMetrics)[number]

export interface Alert {
  id: string
  metric: AlertMetric
  value: number
  time: number
  read: boolean
}

interface AlertState {
  thresholds: Record<AlertMetric, number>
  alerts: Alert[]
  setThreshold: (metric: AlertMetric, value: number) => void
  evaluate: (snapshot: Snapshot) => void
  markRead: (id: string) => void
}

const COOLDOWN_MS = 30_000
const MAX_ALERTS = 50

export const useAlerts = create<AlertState>((set) => ({
  thresholds: { cpu: 80, ram: 85, gpu: 85, disk: 90 },
  alerts: [],
  setThreshold: (metric, value) =>
    set((state) => ({ thresholds: { ...state.thresholds, [metric]: value } })),
  evaluate: (snapshot) =>
    set((state) => {
      const fresh = alertMetrics
        .filter((metric) => snapshot[metric] > state.thresholds[metric])
        .filter((metric) => !state.alerts.some(
          (alert) => alert.metric === metric && snapshot.time - alert.time < COOLDOWN_MS,
        ))
        .map((metric) => ({
          id: `${metric}-${snapshot.time}`,
          metric,
          value: snapshot[metric],
          time: snapshot.time,
          read: false,
        }))

      return fresh.length ? { alerts: [...fresh, ...state.alerts].slice(0, MAX_ALERTS) } : state
    }),
  markRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map((alert) => (alert.id === id ? { ...alert, read: true } : alert)),
    })),
}))