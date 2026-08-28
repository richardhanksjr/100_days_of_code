const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokens = (s: string) => new Set(normalize(s).split(' ').filter((w) => w.length > 2))

const contains = (hay: string, needle: string) => {
  const h = normalize(hay)
  const n = normalize(needle)
  if (!n) return false
  if (h.includes(n)) return true
  const nt = [...tokens(n)]
  if (nt.length === 0) return false
  const ht = tokens(h)
  const overlap = nt.filter((t) => ht.has(t)).length
  return overlap / nt.length >= 0.6
}

export interface GraspResult {
  score: number
  hits: string[]
  missing: string[]
  followUp: string
}

export const scoreOpenAnswer = (
  answer: string,
  expected: string[],
  followUps?: string[],
): GraspResult => {
  if (!answer.trim()) {
    return {
      score: 0,
      hits: [],
      missing: expected,
      followUp: 'Say it in your own words. What are you actually pointing to?',
    }
  }
  const hits = expected.filter((e) => contains(answer, e))
  const missing = expected.filter((e) => !contains(answer, e))
  const score = expected.length === 0 ? 0.5 : hits.length / expected.length
  const followUp =
    score >= 0.8
      ? 'Held. Now take one step further: what would you exclude?'
      : missing.length
        ? (followUps?.[0] ??
          `Not yet. You have not pinned down: ${missing[0]}. What would you say if you had to point to it?`)
        : 'Close — tighten the differentia. What sets these units apart from the rest of the genus?'
  return { score, hits, missing, followUp }
}

export const scoreMcq = (choiceId: string, correctIds: string[]): GraspResult => {
  const ok = correctIds.includes(choiceId)
  return {
    score: ok ? 1 : 0.12,
    hits: ok ? ['correct discrimination'] : [],
    missing: ok ? [] : ['the unit that actually belongs'],
    followUp: ok
      ? 'Right. Why do the others fail — which characteristic do they lack?'
      : 'That is not a unit of this concept. What essential characteristic is missing?',
  }
}

export const graspLabel = (score: number): string => {
  if (score >= 0.85) return 'Held'
  if (score >= 0.65) return 'Near'
  if (score >= 0.4) return 'Partial'
  if (score >= 0.2) return 'Thin'
  return 'Missed'
}
