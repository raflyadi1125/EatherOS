import { useEffect, useRef, useState } from 'react'
import { runCpuBenchmark } from '../../lib/benchmark'

interface Result {
  id: number
  seconds: number
  score: number
}

export function Benchmarks() {
  const [seconds, setSeconds] = useState(3)
  const [progress, setProgress] = useState<number | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const stop = useRef(false)
  const running = progress !== null

  useEffect(() => () => { stop.current = true }, [])

  async function start() {
    stop.current = false
    setProgress(0)
    const score = await runCpuBenchmark(seconds, () => stop.current, setProgress)
    if (score !== null) {
      setResults((current) => [{ id: Date.now(), seconds, score }, ...current])
    }
    setProgress(null)
  }

  const best = Math.max(0, ...results.map((result) => result.score))

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Benchmarks</h1>

      <section className="card-3d space-y-4 p-5">
        <p className="text-sm text-muted">
          Tes ini membebani CPU. Kipas bisa lebih kencang dan baterai lebih cepat habis.
        </p>

        <div className="flex flex-wrap gap-3">
          {[3, 5, 10].map((value) => (
            <button
              key={value}
              disabled={running}
              aria-pressed={seconds === value}
              onClick={() => setSeconds(value)}
              className={`button-3d px-3 py-1 ${seconds === value ? 'ring-2 ring-muted' : ''}`}
            >
              {value} detik
            </button>
          ))}
          <button className="button-3d px-4 py-1 font-semibold" onClick={running ? () => (stop.current = true) : start}>
            {running ? 'Hentikan' : 'Mulai tes CPU'}
          </button>
        </div>

        {running && (
          <div className="h-3 rounded-full bg-ink">
            <div className="h-full rounded-full bg-muted" style={{ width: `${progress}%` }} />
          </div>
        )}
      </section>

      <ul className="space-y-4">
        {results.map((result) => (
          <li key={result.id} className="card-3d flex justify-between p-4 tabular-nums">
            <span>Tes {result.seconds} detik</span>
            <span>
              {result.score.toFixed(0)} juta operasi/detik ({((result.score / best) * 100).toFixed(0)}% dari terbaik)
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}