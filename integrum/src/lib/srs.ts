import type { Dimension, Mastery } from '../types'

export const overallGrasp = (m: Mastery): number => {
  const keys: Dimension[] = [
    'definition',
    'units',
    'omission',
    'reduction',
    'discrimination',
    'integration',
  ]
  return keys.reduce((s, k) => s + m[k], 0) / keys.length
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n))

export const isDue = (dueAt: string, now = new Date()): boolean =>
  new Date(dueAt).getTime() <= now.getTime()

export const daysUntilDue = (dueAt: string, now = new Date()): number => {
  const ms = new Date(dueAt).getTime() - now.getTime()
  return Math.ceil(ms / (1000 * 60 * 60 * 24))
}

/**
 * Dimension-aware spacing. A weak dimension pulls the next review forward.
 * Strong, even grasp lengthens the interval. Elaboration rises when
 * integration was exercised, so later reviews prefer horizontal pairing.
 */
export const applyReview = (
  mastery: Mastery,
  dimension: Dimension,
  grasp: number,
  now = new Date(),
): Mastery => {
  const next: Mastery = { ...mastery, [dimension]: clamp01(mastery[dimension] * 0.45 + grasp * 0.55) }
  next.reviewCount = mastery.reviewCount + 1
  next.lastReviewedAt = now.toISOString()

  const g = overallGrasp(next)
  const weakest = Math.min(
    next.definition,
    next.units,
    next.omission,
    next.reduction,
    next.discrimination,
    next.integration,
  )

  let stability = mastery.stabilityDays
  if (grasp < 0.4 || weakest < 0.35) {
    stability = Math.max(1, Math.round(stability * 0.5))
  } else if (g > 0.75 && grasp > 0.7) {
    stability = Math.min(45, Math.round(stability * 1.7 + 1))
  } else if (grasp > 0.55) {
    stability = Math.min(30, Math.round(stability * 1.25 + 0.5))
  } else {
    stability = Math.max(1, Math.round(stability * 0.85))
  }
  next.stabilityDays = stability

  if (dimension === 'integration' && grasp >= 0.55) {
    next.elaboration = Math.min(2, mastery.elaboration + 1)
  } else if (grasp >= 0.7 && mastery.elaboration < 1) {
    next.elaboration = 1
  }

  const due = new Date(now)
  due.setHours(8, 0, 0, 0)
  due.setDate(due.getDate() + stability)
  next.dueAt = due.toISOString()
  return next
}

export const formatDue = (dueAt: string): string => {
  const n = daysUntilDue(dueAt)
  if (n <= 0) return 'Due now'
  if (n === 1) return 'Due tomorrow'
  return `Due in ${n}d`
}
