export interface HardwareInfo {
  name: string
  details: Record<string, string>
}

export interface Sensor {
  name: string
  value: number | null // null = tidak tersedia
  unit: string
}

// Data contoh, nanti diganti command Tauri.
export const hardware: HardwareInfo[] = [
  { name: 'CPU', details: { Model: 'Contoh CPU 8-Core', Core: '8', Thread: '16' } },
  { name: 'GPU', details: { Model: 'Contoh GPU', VRAM: '8 GB' } },
  { name: 'Motherboard', details: { Model: 'Contoh Board', BIOS: '1.20' } },
  { name: 'RAM', details: { Kapasitas: '16 GB', Kecepatan: '3200 MT/s' } },
  { name: 'Storage', details: { Model: 'Contoh NVMe SSD', Kapasitas: '512 GB' } },
  { name: 'Network', details: { Adapter: 'Contoh Wi-Fi', Status: 'Terhubung' } },
]

const jitter = (base: number, spread: number) => base + (Math.random() - 0.5) * spread

export function readSensors(): Sensor[] {
  return [
    { name: 'Suhu CPU', value: jitter(58, 6), unit: '°C' },
    { name: 'Suhu GPU', value: jitter(49, 4), unit: '°C' },
    { name: 'Kipas CPU', value: jitter(1400, 120), unit: 'RPM' },
    { name: 'Tegangan CPU', value: jitter(1.2, 0.05), unit: 'V' },
    { name: 'Daya CPU', value: null, unit: 'W' },
  ]
}