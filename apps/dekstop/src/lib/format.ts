import { HIGH_USAGE_PERCENT } from '../constants/config'

export const formatPercent = (value: number) => `${value.toFixed(0)}%`

export const usageColor = (value: number) =>
  value > HIGH_USAGE_PERCENT ? 'bg-warn' : 'bg-accent'

export function formatUptime(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  return `${hours} j ${minutes} m`
}