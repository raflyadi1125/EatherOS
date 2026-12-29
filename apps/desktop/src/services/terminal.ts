export interface Output {
  text: string
  error?: boolean
}

// Simulasi: tidak menjalankan perintah asli.
export function runCommand(input: string): Output {
  const [command, ...args] = input.trim().split(/\s+/)

  switch (command.toLowerCase()) {
    case 'help':
      return { text: 'Perintah: help, echo, date, clear' }
    case 'echo':
      return { text: args.join(' ') }
    case 'date':
      return { text: new Date().toLocaleString('id-ID') }
    default:
      return { text: `Perintah "${command}" tidak dikenal. Ketik help.`, error: true }
  }
}