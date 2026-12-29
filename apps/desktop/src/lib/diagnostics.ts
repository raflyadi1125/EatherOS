import type { Sensor } from '../services/hardware'
import type { Snapshot } from '../types/metrics'

export interface Finding {
  name: string
  value: number
  unit: string
  limit: number
  advice: string
}

const average = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length

export function diagnose(history: Snapshot[], sensors: Sensor[]): Finding[] {
  const recent = history.slice(-60)
  const findings: Finding[] = [
    { name: 'Beban CPU', value: average(recent.map((s) => s.cpu)), unit: '%', limit: 80, advice: 'Cek proses dengan CPU tertinggi.' },
    { name: 'Tekanan memori', value: average(recent.map((s) => s.ram)), unit: '%', limit: 85, advice: 'Tutup aplikasi yang tidak dipakai.' },
    { name: 'Kesibukan disk', value: average(recent.map((s) => s.disk)), unit: '%', limit: 90, advice: 'Cek proses yang sering membaca atau menulis.' },
  ]

  for (const sensor of sensors) {
    if (sensor.unit === '°C' && sensor.value !== null) {
      findings.push({ name: sensor.name, value: sensor.value, unit: '°C', limit: 80, advice: 'Periksa kipas dan aliran udara.' })
    }
  }

  return findings
}