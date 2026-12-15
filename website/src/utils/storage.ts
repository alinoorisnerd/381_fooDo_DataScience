import {CUISINES} from '../data/heatmap'
import type {Plan} from '../types'

const STORAGE_KEY = 'foodo-plans'

const isPlan = (value: unknown): value is Plan => {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const plan = value as Record<string, unknown>

  return (
    typeof plan.id === 'string' &&
    typeof plan.name === 'string' &&
    typeof plan.zip === 'string' &&
    typeof plan.savedAt === 'string' &&
    typeof plan.cuisine === 'string' &&
    (CUISINES as readonly string[]).includes(plan.cuisine)
  )
}

export const readPlans = (): Plan[] => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isPlan) : []
  } catch {
    return []
  }
}

export const writePlans = (plans: Plan[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans))
}
