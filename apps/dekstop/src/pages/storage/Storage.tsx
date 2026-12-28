import { useEffect, useState } from 'react'
import { largestFolders, partitions, readThroughput } from '../../services/storage'
import { formatPercent, usageColor } from '../../utils/format'

export function StorageManager() {
  const [speed, setSpeed] = useState(readThroughput)

  useEffect(() => {
    const timer = setInterval(() => setSpeed(readThroughput()), 1500)
    return () => clearInterval(timer)
  }, [])

  const biggest = Math.max(...largestFolders.map((folder) => folder.sizeGb))

  return (
    <div className="max-w-4xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Storage</h1>
        <p className="text-sm text-muted tabular-nums">
          Baca {speed.read.toFixed(0)} MB/s, tulis {speed.write.toFixed(0)} MB/s. Data contoh.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {partitions.map((disk) => {
          const percent = (disk.usedGb / disk.totalGb) * 100
          return (
            <section key={disk.drive} className="card-3d p-5">
              <h2 className="text-lg font-semibold">{disk.drive} ({disk.filesystem})</h2>
              <p className="my-2 text-3xl font-semibold tabular-nums">{formatPercent(percent)}</p>
              <div className="h-4 rounded-full bg-ink shadow-inner">
                <div className={`h-full rounded-full ${usageColor(percent)}`} style={{ width: `${percent}%` }} />
              </div>
              <p className="mt-3 text-sm text-muted">
                Terpakai {disk.usedGb} dari {disk.totalGb} GB. Kondisi: {disk.health ?? 'tidak tersedia'}
              </p>
            </section>
          )
        })}
      </div>

      <section className="card-3d p-5">
        <h2 className="mb-3 text-lg font-semibold">Folder terbesar</h2>
        <ul className="space-y-3">
          {largestFolders.map(({ path, sizeGb }) => (
            <li key={path}>
              <div className="flex justify-between gap-4 text-sm">
                <span>{path}</span>
                <span className="tabular-nums">{sizeGb} GB</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-ink">
                <div className="h-full rounded-full bg-steel" style={{ width: `${(sizeGb / biggest) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}