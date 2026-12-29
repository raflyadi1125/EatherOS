import { HIGH_USAGE_PERCENT } from '../../constants/config'

export function CpuCores({ cores }: { cores: number[] }) {
  return (
    <div className="flex h-44 gap-3 pt-2">
      {cores.map((value, index) => (
        <div key={index} className="flex flex-1 flex-col items-center gap-2">
          <div className="relative w-full flex-1">
            <div
              className={`bar-3d ${value > HIGH_USAGE_PERCENT ? 'bar-high' : ''}`}
              style={{ height: `${value}%` }}
            />
          </div>
          <span className="text-xs text-muted">{index}</span>
        </div>
      ))}
    </div>
  )
}