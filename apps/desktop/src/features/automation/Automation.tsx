import { useState } from 'react'
import { alertMetrics, type AlertMetric } from '../../stores/alerts'
import { useAutomation, type Condition } from '../../stores/automation'

const field = 'rounded-lg border border-steel bg-ink px-3 py-2'

export function Automation() {
  const { rules, log, addRule, toggleRule } = useAutomation()
  const [name, setName] = useState('')
  const [mode, setMode] = useState<'AND' | 'OR'>('AND')
  const [conditions, setConditions] = useState<Condition[]>([{ metric: 'cpu', above: 70 }])

  const update = (index: number, change: Partial<Condition>) =>
    setConditions((current) => current.map((item, i) => (i === index ? { ...item, ...change } : item)))

  function save() {
    if (!name.trim()) return
    addRule({ name: name.trim(), mode, conditions })
    setName('')
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-semibold">Automation</h1>

      <section className="card-3d space-y-3 p-5">
        <input className={`${field} w-full`} placeholder="Nama aturan" aria-label="Nama aturan"
          value={name} onChange={(event) => setName(event.target.value)} />

        {conditions.map((condition, index) => (
          <div key={index} className="flex flex-wrap items-center gap-3">
            <select className={field} aria-label="Metrik" value={condition.metric}
              onChange={(event) => update(index, { metric: event.target.value as AlertMetric })}>
              {alertMetrics.map((metric) => <option key={metric} value={metric}>{metric.toUpperCase()}</option>)}
            </select>
            <span>di atas</span>
            <input type="number" min={0} max={100} className={`${field} w-24`} aria-label="Batas persen"
              value={condition.above} onChange={(event) => update(index, { above: Number(event.target.value) })} />
            <span>%</span>
          </div>
        ))}

        <div className="flex flex-wrap gap-3">
          {conditions.length < 2 ? (
            <button className="button-3d px-3 py-1" onClick={() => setConditions([...conditions, { metric: 'ram', above: 70 }])}>
              Tambah kondisi
            </button>
          ) : (
            <>
              <select className={field} aria-label="Gabungan" value={mode}
                onChange={(event) => setMode(event.target.value as 'AND' | 'OR')}>
                <option value="AND">Semua (AND)</option>
                <option value="OR">Salah satu (OR)</option>
              </select>
              <button className="button-3d px-3 py-1" onClick={() => setConditions(conditions.slice(0, 1))}>
                Hapus kondisi kedua
              </button>
            </>
          )}
          <button className="button-3d px-3 py-1" onClick={save}>Simpan aturan</button>
        </div>
      </section>

      {rules.map((rule) => (
        <div key={rule.id} className="card-3d flex items-center gap-4 p-4">
          <div className="flex-1">
            <p className="font-semibold">{rule.name}</p>
            <p className="text-sm text-muted">
              {rule.conditions.map((c) => `${c.metric.toUpperCase()} > ${c.above}%`).join(` ${rule.mode} `)}
              {rule.active && ' (terpenuhi)'}
            </p>
          </div>
          <button className="button-3d px-3 py-1" onClick={() => toggleRule(rule.id)}>
            {rule.enabled ? 'Nonaktifkan' : 'Aktifkan'}
          </button>
        </div>
      ))}

      <section className="card-3d p-5">
        <h2 className="mb-2 text-lg font-semibold">Riwayat</h2>
        {log.length === 0 && <p className="text-muted">Belum ada aturan yang terpenuhi.</p>}
        <ul className="space-y-1 text-sm">
          {log.map((entry) => <li key={entry.id}>{entry.text}</li>)}
        </ul>
      </section>
    </div>
  )
}