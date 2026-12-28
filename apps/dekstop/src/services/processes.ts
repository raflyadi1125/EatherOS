export interface Process {
  pid: number
  name: string
  cpu: number
  memoryMb: number
}

// Data tiruan, nanti diganti command Tauri.
let processes: Process[] = ['chrome', 'code', 'explorer', 'discord', 'node', 'spotify', 'svchost']
  .map((name, index) => ({ pid: 1200 + index * 37, name: `${name}.exe`, cpu: 5, memoryMb: 120 + index * 85 }))

export function listProcesses(): Process[] {
  processes = processes.map((item) => ({ ...item, cpu: Math.random() * 20 }))
  return processes
}

export function endProcess(pid: number) {
  processes = processes.filter((item) => item.pid !== pid)
}