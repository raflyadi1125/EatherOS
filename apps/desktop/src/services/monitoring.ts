import type { Snapshot } from '../types/metrics'
import { SAMPLING_MS } from '../constants/config'

// Data tiruan. Nanti diganti dengan event dari backend Tauri.
const CORE_COUNT = 8

const drift = (value: number, step: number) =>
  Math.min(100, Math.max(2, value + (Math.random() - 0.5) * step))

export function subscribe(onData: (snapshot: Snapshot) => void, intervalMs = SAMPLING_MS) {
  let cpu = 35
  let uptime = 5400

  const timer = setInterval(() => {
    cpu = drift(cpu, 14)
    uptime += intervalMs / 1000

    onData({
      time: Date.now(),
      cpu,
      cores: Array.from({ length: CORE_COUNT }, () => drift(cpu, 45)),
      ram: drift(61, 3),
      gpu: drift(24, 10),
      disk: drift(47, 1),
      netDown: Math.random() * 12,
      netUp: Math.random() * 3,
      uptime,
      processes: 214,
    })
  }, intervalMs)

  return () => clearInterval(timer)
}