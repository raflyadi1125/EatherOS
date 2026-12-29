import { create } from 'zustand'
import type { Snapshot } from '../types/metrics'
import type { AlertMetric } from './alerts'

export interface Condition {
  metric: AlertMetric
  above: number
}

export interface Rule {
  id: number
  name: string
  mode: 'AND' | 'OR'
  conditions: Condition[]
  enabled: boolean
  active: boolean // sedang terpenuhi
}

interface AutomationState {
  rules: Rule[]
  log: { id: string; text: string }[]
  addRule: (rule: Pick<Rule, 'name' | 'mode' | 'conditions'>) => void
  toggleRule: (id: number) => void
  runRules: (snapshot: Snapshot) => void
}

const matches = (rule: Rule, snapshot: Snapshot) => {
  const test = ({ metric, above }: Condition) => snapshot[metric] > above
  return rule.mode === 'AND' ? rule.conditions.every(test) : rule.conditions.some(test)
}

export const useAutomation = create<AutomationState>((set) => ({
  rules: [],
  log: [],
  addRule: (rule) =>
    set((state) => ({
      rules: [...state.rules, { ...rule, id: Date.now(), enabled: true, active: false }],
    })),
  toggleRule: (id) =>
    set((state) => ({
      rules: state.rules.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled, active: false } : rule,
      ),
    })),
  runRules: (snapshot) =>
    set((state) => {
      const rules = state.rules.map((rule) => ({
        ...rule,
        active: rule.enabled && matches(rule, snapshot),
      }))
      // Catat hanya saat aturan baru mulai terpenuhi.
      const entries = rules
        .filter((rule, index) => rule.active && !state.rules[index].active)
        .map((rule) => ({
          id: `${rule.id}-${snapshot.time}`,
          text: `${new Date(snapshot.time).toLocaleTimeString('id-ID')}: ${rule.name} terpenuhi`,
        }))

      return { rules, log: [...entries, ...state.log].slice(0, 30) }
    }),
}))