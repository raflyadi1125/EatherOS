import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts'
import type { Snapshot } from '../../types/metrics'

export function CpuChart({ history }: { history: Snapshot[] }) {
  return (
    <div className="h-48">
      <ResponsiveContainer>
        <AreaChart data={history}>
          <YAxis domain={[0, 100]} width={32} stroke="var(--color-muted)" />
          <Tooltip
            formatter={(value) => `${Number(value).toFixed(1)}%`}
            labelFormatter={() => ''}
            contentStyle={{ background: 'var(--color-panel)', border: 0 }}
          />
          <Area
            dataKey="cpu"
            name="CPU"
            stroke="var(--color-accent)"
            fill="var(--color-accent)"
            fillOpacity={0.15}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}