export interface StartupApp {
  name: string
  source: 'Registry' | 'Folder Startup'
  impact: 'Tinggi' | 'Sedang' | 'Rendah' | null // null = tidak tersedia
  enabled: boolean
}

// Data tiruan, nanti diganti command Tauri.
export const initialStartupApps: StartupApp[] = [
  { name: 'Discord', source: 'Registry', impact: 'Tinggi', enabled: true },
  { name: 'OneDrive', source: 'Registry', impact: 'Sedang', enabled: true },
  { name: 'Spotify', source: 'Folder Startup', impact: 'Rendah', enabled: false },
  { name: 'Steam', source: 'Registry', impact: null, enabled: false },
]