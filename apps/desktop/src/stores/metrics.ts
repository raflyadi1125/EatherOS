import { create } from 'zustand'
import type { Snapshot } from '../types/metrics'
import { useMonitoring } from './monitoring'

interface MetricsState {
  history: Snapshot[]
  addSnapshot: (snapshot: Snapshot) => void
}

export const useMetrics = create<MetricsState>((set) => ({
  history: [],
  addSnapshot: (snapshot) =>
    set((state) => ({
      history: [...state.history, snapshot].slice(-useMonitoring.getState().historyLimit),
    })),
}))