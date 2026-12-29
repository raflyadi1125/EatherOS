export interface Plugin {
  id: string
  name: string
  version: string
  latest: string
  permissions: string[]
  installed: boolean
  enabled: boolean
}

// Data tiruan, nanti diganti command Tauri.
export const initialPlugins: Plugin[] = [
  { id: 'example', name: 'Example Plugin', version: '1.0.0', latest: '1.0.0', permissions: ['Baca metrik'], installed: true, enabled: true },
  { id: 'battery', name: 'Battery Monitor', version: '0.9.0', latest: '1.1.0', permissions: ['Baca status baterai'], installed: true, enabled: false },
  { id: 'gpu', name: 'GPU Advanced', version: '2.0.0', latest: '2.0.0', permissions: ['Baca sensor GPU'], installed: false, enabled: false },
  { id: 'smart', name: 'Disk SMART', version: '1.2.0', latest: '1.2.0', permissions: ['Baca data SMART'], installed: false, enabled: false },
]