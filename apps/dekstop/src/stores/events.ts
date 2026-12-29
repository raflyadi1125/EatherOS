import { create } from 'zustand'
import { useAlerts } from './alerts'
import { useAutomation } from './automation'

export const categories = ['Aplikasi', 'Alert', 'Automation', 'Konfigurasi'] as const
export type Category = (typeof categories)[number]

export interface AppEvent {
  id: string
  category: Category
  message: string
  time: number
}

const createEvent = (category: Category, message: string): AppEvent => ({
  id: crypto.randomUUID(),
  category,
  message,
  time: Date.now(),
})

export const useEvents = create<{ events: AppEvent[] }>(() => ({
  events: [createEvent('Aplikasi', 'AetherOS dibuka')],
}))

const add = (category: Category, message: string) =>
  useEvents.setState(({ events }) => ({
    events: [createEvent(category, message), ...events].slice(0, 200),
  }))

useAlerts.subscribe((state, previous) => {
  for (const alert of state.alerts) {
    if (!previous.alerts.some((old) => old.id === alert.id)) {
      add('Alert', `${alert.metric.toUpperCase()} mencapai ${alert.value.toFixed(0)}%`)
    }
  }
  if (state.thresholds !== previous.thresholds) {
    add('Konfigurasi', 'Batas peringatan diubah')
  }
})

useAutomation.subscribe((state, previous) => {
  for (const entry of state.log) {
    if (!previous.log.some((old) => old.id === entry.id)) add('Automation', entry.text)
  }
})