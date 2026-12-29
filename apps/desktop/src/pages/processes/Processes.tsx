import { useEffect, useState } from 'react'
import { endProcess, listProcesses } from '../../services/processes'

export function Processes() {
  const [items, setItems] = useState(listProcesses)
  const [query, setQuery] = useState('')
  const [confirmPid, setConfirmPid] = useState<number | null>(null)

  useEffect(() => {
    const timer = setInterval(() => setItems(listProcesses()), 2000)
    return () => clearInterval(timer)
  }, [])

  const visible = items
    .filter((item) => item.name.includes(query.toLowerCase()))
    .sort((a, b) => b.memoryMb - a.memoryMb)

  function handleEnd(pid: number) {
    if (confirmPid !== pid) return setConfirmPid(pid)
    endProcess(pid)
    setItems(listProcesses())
    setConfirmPid(null)
  }

  return (
    <div className="max-w-4xl space-y-5">
      <h1 className="text-2xl font-semibold">Processes</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari proses"
        aria-label="Cari proses"
        className="w-full rounded-lg border border-steel bg-ink px-4 py-2 shadow-inner"
      />
      <div className="card-3d overflow-x-auto p-3">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="p-2">Nama</th>
              <th>PID</th>
              <th>CPU</th>
              <th>Memori</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.pid} className="border-t border-line hover:bg-line">
                <td className="p-2">{item.name}</td>
                <td>{item.pid}</td>
                <td>{item.cpu.toFixed(1)}%</td>
                <td>{item.memoryMb} MB</td>
                <td className="py-2 text-right">
                  <button className="button-3d px-3 py-1" onClick={() => handleEnd(item.pid)}>
                    {confirmPid === item.pid ? 'Yakin akhiri?' : 'Akhiri'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}