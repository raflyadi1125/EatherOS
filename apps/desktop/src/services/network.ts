export interface Connection {
  id: number
  process: string
  local: string
  remote: string
  state: 'ESTABLISHED' | 'LISTENING' | 'TIME_WAIT'
}

// Data contoh, nanti diganti command Tauri.
export const adapter: Record<string, string> = {
  Adapter: 'Contoh Wi-Fi',
  'Alamat IP': '192.168.1.10',
  'Alamat MAC': '00:00:5E:00:53:01',
  Gateway: '192.168.1.1',
  DNS: '1.1.1.1',
}

export const connections: Connection[] = [
  { id: 1, process: 'chrome.exe', local: '192.168.1.10:52011', remote: '203.0.113.20:443', state: 'ESTABLISHED' },
  { id: 2, process: 'discord.exe', local: '192.168.1.10:52044', remote: '198.51.100.7:443', state: 'ESTABLISHED' },
  { id: 3, process: 'node.exe', local: '127.0.0.1:1420', remote: '-', state: 'LISTENING' },
  { id: 4, process: 'code.exe', local: '192.168.1.10:52090', remote: '192.0.2.15:443', state: 'TIME_WAIT' },
]