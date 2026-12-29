import type { AlertMetric } from '../stores/alerts'

export interface Profile {
  name: string
  intervalMs: number
  thresholds: Record<AlertMetric, number>
}

export const profiles: Profile[] = [
  { name: 'Normal', intervalMs: 1000, thresholds: { cpu: 80, ram: 85, gpu: 85, disk: 90 } },
  { name: 'Gaming', intervalMs: 500, thresholds: { cpu: 90, ram: 90, gpu: 95, disk: 90 } },
  { name: 'Developer', intervalMs: 1000, thresholds: { cpu: 90, ram: 90, gpu: 85, disk: 90 } },
  { name: 'Battery Saver', intervalMs: 5000, thresholds: { cpu: 60, ram: 85, gpu: 50, disk: 90 } },
  { name: 'Diagnostic', intervalMs: 250, thresholds: { cpu: 70, ram: 75, gpu: 75, disk: 80 } },
]