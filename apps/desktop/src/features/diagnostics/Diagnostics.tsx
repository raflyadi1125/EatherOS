import { useState } from 'react'
import { readSensors } from '../../services/hardware'
import { useMetrics } from '../../stores/metrics'
import { diagnose, type Finding } from '../../lib/diagnostics'
import { downloadFile } from '../../lib/export'

export function Diagnostics() {
  const history = useMetrics((state) => state.history)
  const [report, setReport] = useState<Finding[] | null>(null)

  const problems = report?.filter((item) => item.value > item.limit).length ?? 0

  function download() {
    const text = report!
      .map((item) => `${item.name}: ${item.value.toFixed(0)}${item.unit} (batas ${item.limit}${item.unit})`)
      .join('\n')
    downloadFile('diagnostik.txt', text, 'text/plain')
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Diagnostics</h1>

      <div className="flex gap-3">
        <button
          className="button-3d px-4 py-2 disabled:opacity-40"
          disabled={history.length === 0}
          onClick={() => setReport(diagnose(history, readSensors()))}
        >
          Mulai diagnosa
        </button>
        {report && (
          <button className="button-3d px-4 py-2" onClick={download}>Unduh laporan</button>
        )}
      </div>

      {report && (
        <>
          <p className="card-3d p-5 text-lg font-semibold">
            {problems === 0 ? 'Sistem dalam kondisi baik' : `${problems} hal perlu diperhatikan`}
          </p>
          <ul className="space-y-4">
            {report.map((item) => {
              const bad = item.value > item.limit
              return (
                <li key={item.name} className="card-3d p-4">
                  <div className="flex justify-between gap-4">
                    <span className="font-semibold">{item.name}</span>
                    <span className="tabular-nums">
                      {item.value.toFixed(0)}{item.unit}, {bad ? 'perlu dicek' : 'normal'}
                    </span>
                  </div>
                  {bad && <p className="mt-1 text-sm text-muted">{item.advice}</p>}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}