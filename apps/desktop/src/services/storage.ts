export interface Partition {
  drive: string
  filesystem: string
  totalGb: number
  usedGb: number
  health: string | null // null = SMART tidak tersedia
}

export interface FolderSize {
  path: string
  sizeGb: number
}

// Data contoh, nanti diganti command Tauri.
export const partitions: Partition[] = [
  { drive: 'C:', filesystem: 'NTFS', totalGb: 237, usedGb: 198, health: 'Baik' },
  { drive: 'D:', filesystem: 'NTFS', totalGb: 274, usedGb: 96, health: null },
]

export const largestFolders: FolderSize[] = [
  { path: 'C:\\Users', sizeGb: 84 },
  { path: 'C:\\Program Files', sizeGb: 46 },
  { path: 'C:\\Windows', sizeGb: 32 },
  { path: 'D:\\Projects', sizeGb: 21 },
]

export const readThroughput = () => ({
  read: Math.random() * 180,
  write: Math.random() * 90,
})