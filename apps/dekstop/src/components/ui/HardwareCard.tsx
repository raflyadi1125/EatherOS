import type { HardwareInfo } from '../../services/hardware'

export function HardwareCard({ name, details }: HardwareInfo) {
  return (
    <section className="card-3d p-5">
      <h2 className="mb-3 text-lg font-semibold">{name}</h2>
      <dl className="space-y-1 text-sm">
        {Object.entries(details).map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}