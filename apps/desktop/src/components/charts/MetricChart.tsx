import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts'
import type { Snapshot } from '../../types/metrics'

interface Series {
  key: 'cpu' | 'ram' | 'gpu' | 'disk' | 'netDown' | 'netUp'
  name: string
}

interface MetricChartProps {
  title: string
  unit: string
  data: Snapshot[]
  series: Series[]
  max?: number
}

const colors = ['var(--color-text)', 'var(--color-steel)']

export function MetricChart({ title, unit, data, series, max }: MetricChartProps) {
  const latest = data.at(-1)

  return (
    <section className="card-3d p-5">
      <h2 className="text-muted">{title}</h2>
      <p className="mb-3 text-xl font-semibold tabular-nums">
        {series.map(({ key, name }) => `${name} ${latest?.[key].toFixed(1) ?? '0'} ${unit}`).join(', ')}
      </p>
      <div className="h-36">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <YAxis domain={[0, max ?? 'auto']} width={32} stroke="var(--color-muted)" />
            <Tooltip
              formatter={(value) => `${Number(value).toFixed(1)} ${unit}`}
              labelFormatter={() => ''}
              contentStyle={{ background: 'var(--color-ink)', border: 0 }}
            />
            {series.map(({ key, name }, index) => (
              <Area
                key={key}
                dataKey={key}
                name={name}
                stroke={colors[index]}
                fill={colors[index]}
                fillOpacity={0.25}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}