import { useEffect, useState } from 'react'
import { HardwareCard } from '../../components/ui/HardwareCard'
import { hardware, readSensors } from '../../services/hardware'

export function Hardware() {
  const [sensors, setSensors] = useState(readSensors)

  useEffect(() => {
    const timer = setInterval(() => setSensors(readSensors()), 2000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="max-w-5xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Hardware</h1>
        <p className="text-sm text-muted">Data contoh, belum membaca perangkatmu.</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hardware.map((item) => (
          <HardwareCard key={item.name} {...item} />
        ))}
      </div>

      <section className="card-3d p-5">
        <h2 className="mb-3 text-lg font-semibold">Sensor</h2>
        <ul className="divide-y divide-line">
          {sensors.map(({ name, value, unit }) => (
            <li key={name} className="flex justify-between py-2">
              <span>{name}</span>
              <span className={value === null ? 'text-muted' : 'tabular-nums'}>
                {value === null ? 'Tidak tersedia' : `${value.toFixed(unit === 'V' ? 2 : 0)} ${unit}`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}