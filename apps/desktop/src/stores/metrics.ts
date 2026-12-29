import { create } from 'zustand'
import type { Snapshot } from '../types/metrics'
import { HISTORY_LIMIT } from '../utils/config'

interface MetricsState {
  history: Snapshot[]
  addSnapshot: (snapshot: Snapshot) => void
}

export const useMetrics = create<MetricsState>((set) => ({
  history: [],
  addSnapshot: (snapshot) =>
    set((state) => ({ history: [...state.history, snapshot].slice(-HISTORY_LIMIT) })),
}))