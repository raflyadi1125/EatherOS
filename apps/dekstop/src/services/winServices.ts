export interface WinService {
  name: string
  description: string
  startup: 'Otomatis' | 'Manual' | 'Nonaktif'
  running: boolean
}

// Data tiruan, nanti diganti command Tauri.
export const initialServices: WinService[] = [
  { name: 'Spooler', description: 'Antrean cetak', startup: 'Otomatis', running: true },
  { name: 'wuauserv', description: 'Windows Update', startup: 'Manual', running: false },
  { name: 'Audiosrv', description: 'Audio Windows', startup: 'Otomatis', running: true },
  { name: 'BITS', description: 'Transfer di latar belakang', startup: 'Manual', running: false },
  { name: 'Fax', description: 'Layanan faks', startup: 'Nonaktif', running: false },
]