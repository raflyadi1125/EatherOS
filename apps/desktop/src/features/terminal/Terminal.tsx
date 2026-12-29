import { useState, type KeyboardEvent } from 'react'
import { runCommand, type Output } from '../../services/terminal'

interface Tab {
  id: number
  lines: Output[]
  history: string[]
}

const createTab = (id: number): Tab => ({ id, lines: [{ text: 'Ketik help untuk mulai.' }], history: [] })

export function Terminal() {
  const [tabs, setTabs] = useState<Tab[]>([createTab(1)])
  const [activeId, setActiveId] = useState(1)
  const [input, setInput] = useState('')
  const [cursor, setCursor] = useState<number | null>(null)
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0]

  function selectTab(id: number) {
    setActiveId(id)
    setInput('')
    setCursor(null)
  }

  function addTab() {
    const id = Math.max(...tabs.map((tab) => tab.id)) + 1
    setTabs([...tabs, createTab(id)])
    selectTab(id)
  }

  function submit() {
    const command = input.trim()
    if (!command) return

    const lines =
      command.toLowerCase() === 'clear'
        ? []
        : [...active.lines, { text: `> ${command}` }, runCommand(command)]

    setTabs(tabs.map((tab) =>
      tab.id === active.id ? { ...tab, lines, history: [...tab.history, command] } : tab,
    ))
    setInput('')
    setCursor(null)
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') return submit()
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return

    event.preventDefault()
    const { history } = active
    const step = event.key === 'ArrowUp' ? -1 : 1
    const next = Math.max(0, Math.min(history.length, (cursor ?? history.length) + step))
    setCursor(next)
    setInput(history[next] ?? '')
  }

  return (
    <div className="max-w-5xl space-y-5">
      <h1 className="text-2xl font-semibold">Terminal</h1>

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`button-3d px-3 py-1 ${tab.id === active.id ? 'ring-2 ring-muted' : ''}`}
          >
            Tab {tab.id}
          </button>
        ))}
        <button className="button-3d px-3 py-1" onClick={addTab}>Tab baru</button>
      </div>

      <div className="card-3d p-4 font-mono text-sm">
        <div className="h-80 overflow-auto whitespace-pre-wrap rounded-lg bg-ink p-3">
          {active.lines.map((line, index) => (
            <p key={index} className={line.error ? 'font-bold text-muted' : ''}>
              {line.error ? `Error: ${line.text}` : line.text}
            </p>
          ))}
        </div>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKey}
          aria-label="Perintah"
          placeholder="Ketik perintah lalu Enter"
          className="mt-3 w-full rounded-lg border border-steel bg-ink px-3 py-2"
        />
      </div>
    </div>
  )
}