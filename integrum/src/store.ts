import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SEED_CONCEPTS, SEED_SOURCES } from './data/seed'
import { formFromText } from './lib/formation'
import { pickQuestion } from './lib/questions'
import { applyReview, isDue, overallGrasp } from './lib/srs'
import { scoreMcq, scoreOpenAnswer } from './lib/grasp'
import type {
  Concept,
  Dimension,
  PipelineStage,
  Question,
  Source,
  SourceKind,
  TutorSession,
  TutorTurn,
} from './types'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

interface IntegrumState {
  sources: Source[]
  concepts: Concept[]
  sessions: TutorSession[]
  pipeline: PipelineStage
  pipelineNote: string
  activeQuestion: Question | null
  activeSession: TutorSession | null
  seenQuestionIds: string[]
  hydrate: () => void
  resetDemo: () => void
  ingest: (kind: SourceKind, body: string, title?: string) => Promise<string[]>
  updateConcept: (id: string, patch: Partial<Concept>) => void
  advanceFormation: (id: string, step: number) => void
  confirmFormation: (id: string) => void
  startTutor: (conceptIds: string[]) => Question
  submitAnswer: (answer: string, choiceId?: string) => TutorTurn
  nextQuestion: () => Question | null
  endTutor: () => void
}

const blankSession = (conceptIds: string[]): TutorSession => ({
  id: `ses-${Date.now().toString(36)}`,
  conceptIds,
  turns: [],
  startedAt: new Date().toISOString(),
})

export const useIntegrum = create<IntegrumState>()(
  persist(
    (set, get) => ({
      sources: SEED_SOURCES,
      concepts: SEED_CONCEPTS,
      sessions: [],
      pipeline: 'idle',
      pipelineNote: '',
      activeQuestion: null,
      activeSession: null,
      seenQuestionIds: [],

      hydrate: () => {
        const { concepts } = get()
        if (!concepts.length) {
          set({ sources: SEED_SOURCES, concepts: SEED_CONCEPTS })
        }
      },

      resetDemo: () => {
        set({
          sources: SEED_SOURCES,
          concepts: SEED_CONCEPTS,
          sessions: [],
          pipeline: 'idle',
          pipelineNote: '',
          activeQuestion: null,
          activeSession: null,
          seenQuestionIds: [],
        })
      },

      ingest: async (kind, body, title) => {
        set({ pipeline: 'normalizing', pipelineNote: 'Normalizing the source into a single text of concretes.' })
        await delay(700)
        set({ pipeline: 'isolating', pipelineNote: 'Isolating candidate units — particulars that may share a kind.' })
        await delay(650)
        set({
          pipeline: 'omitting',
          pipelineNote: 'Asking which measurements vary, and what characteristic is retained.',
        })
        await delay(650)
        set({
          pipeline: 'defining',
          pipelineNote: 'Proposing genus, differentia, and a contextual definition.',
        })
        await delay(550)
        set({
          pipeline: 'integrating',
          pipelineNote: 'Placing the new concepts against what you already hold.',
        })
        await delay(500)

        const result = formFromText(kind, body, title)
        const existing = get().concepts
        const domain = guessDomain(body)
        const next = [...existing]
        const ids: string[] = []
        let mergedAny = false

        result.concepts.forEach((incoming, i) => {
          const match = next.find(
            (c) => c.name.toLowerCase() === incoming.name.toLowerCase(),
          )
          if (match) {
            const known = new Set(match.units.map((u) => u.label.toLowerCase()))
            const units = [
              ...match.units,
              ...incoming.units.filter((u) => !known.has(u.label.toLowerCase())),
            ]
            const sourceIds = [...new Set([...match.sourceIds, result.source.id])]
            const integrations = [...match.integrations]
            for (const link of incoming.integrations) {
              if (!integrations.some((x) => x.conceptId === link.conceptId)) {
                integrations.push(link)
              }
            }
            const merged = { ...match, units, sourceIds, integrations }
            const idx = next.findIndex((c) => c.id === match.id)
            next[idx] = merged
            ids.push(match.id)
            mergedAny = true
            return
          }
          const placed = {
            ...incoming,
            domain: incoming.domain === 'Inbox' ? domain : incoming.domain,
            position: {
              x: 42 + i * 16 + (existing.length % 5),
              y: 58 + (i % 2) * 8,
            },
          }
          next.unshift(placed)
          ids.push(placed.id)
        })

        set({
          sources: [result.source, ...get().sources],
          concepts: next,
          pipeline: 'ready',
          pipelineNote: mergedAny
            ? 'That kind is already on the desk. New units from this source were added — check they belong.'
            : 'Proposed. Walk the formation before you accept it as knowledge.',
        })
        return ids
      },

      updateConcept: (id, patch) =>
        set({
          concepts: get().concepts.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }),

      advanceFormation: (id, step) =>
        set({
          concepts: get().concepts.map((c) =>
            c.id === id
              ? {
                  ...c,
                  formationStep: step,
                  formationStatus: c.formationStatus === 'formed' ? 'formed' : 'forming',
                }
              : c,
          ),
        }),

      confirmFormation: (id) =>
        set({
          concepts: get().concepts.map((c) =>
            c.id === id
              ? { ...c, formationStatus: 'formed', formationStep: 7 }
              : c,
          ),
        }),

      startTutor: (conceptIds) => {
        const concepts = get().concepts
        const primary =
          concepts.find((c) => c.id === conceptIds[0]) ?? concepts[0]
        const preferIntegration =
          conceptIds.length > 1 || (primary?.mastery.elaboration ?? 0) >= 1
        const q = pickQuestion(primary, concepts, [], preferIntegration)
        const session = blankSession(conceptIds)
        set({
          activeSession: session,
          activeQuestion: q,
          seenQuestionIds: [q.id],
        })
        return q
      },

      submitAnswer: (answer, choiceId) => {
        const q = get().activeQuestion
        const session = get().activeSession
        if (!q || !session) {
          throw new Error('No active question')
        }
        const result = q.kind === 'mcq'
          ? scoreMcq(
              choiceId ?? '',
              (q.choices ?? []).filter((c) => c.correct).map((c) => c.id),
            )
          : scoreOpenAnswer(answer, q.expected)

        const turn: TutorTurn = {
          id: `t-${Date.now().toString(36)}`,
          question: q,
          answer: q.kind === 'mcq' ? (q.choices?.find((c) => c.id === choiceId)?.text ?? '') : answer,
          grasp: result.score,
          hits: result.hits,
          missing: result.missing,
          followUp: result.followUp,
          at: new Date().toISOString(),
        }

        const concepts = get().concepts.map((c) => {
          if (c.id !== q.conceptId) return c
          return { ...c, mastery: applyReview(c.mastery, q.dimension, result.score) }
        })

        set({
          concepts,
          activeSession: { ...session, turns: [...session.turns, turn] },
        })
        return turn
      },

      nextQuestion: () => {
        const session = get().activeSession
        if (!session) return null
        const concepts = get().concepts
        const last = session.turns[session.turns.length - 1]
        const lastConcept = concepts.find((c) => c.id === last?.question.conceptId)
        const preferIntegration =
          (last?.grasp ?? 0) >= 0.65 || session.conceptIds.length > 1
        // rotate among session concepts for horizontal integration
        const ids = session.conceptIds
        const idx = lastConcept ? ids.indexOf(lastConcept.id) : 0
        const nextId = ids[(idx + 1) % ids.length] ?? ids[0]
        const nextConcept = concepts.find((c) => c.id === nextId) ?? lastConcept
        if (!nextConcept) return null
        const q = pickQuestion(nextConcept, concepts, get().seenQuestionIds, preferIntegration)
        set({
          activeQuestion: q,
          seenQuestionIds: [...get().seenQuestionIds, q.id],
        })
        return q
      },

      endTutor: () => {
        const session = get().activeSession
        if (session && session.turns.length > 0) {
          set({
            sessions: [{ ...session, endedAt: new Date().toISOString() }, ...get().sessions],
          })
        }
        set({ activeSession: null, activeQuestion: null })
      },
    }),
    {
      name: 'integrum-v1',
      partialize: (s) => ({
        sources: s.sources,
        concepts: s.concepts,
        sessions: s.sessions,
      }),
    },
  ),
)

const guessDomain = (body: string) => {
  const t = body.toLowerCase()
  if (/(photosynth|cell|chlorophyll|metabol|respir)/.test(t)) return 'Biology'
  if (/(concept|omission|genus|epistem|definition|unit)/.test(t)) return 'Epistemology'
  if (/(interest|inflat|price|money|principal)/.test(t)) return 'Economics'
  return 'Inbox'
}

export const selectDue = (concepts: Concept[]) =>
  concepts.filter((c) => c.formationStatus === 'formed' && isDue(c.mastery.dueAt))

export const selectForming = (concepts: Concept[]) =>
  concepts.filter((c) => c.formationStatus !== 'formed')

export const selectIntegrationPair = (concepts: Concept[]): [Concept, Concept] | null => {
  const due = selectDue(concepts)
  for (const c of due) {
    const partner = concepts.find(
      (o) => o.id !== c.id && c.integrations.some((i) => i.conceptId === o.id),
    )
    if (partner) return [c, partner]
  }
  const formed = concepts.filter((c) => c.formationStatus === 'formed')
  if (formed.length >= 2) {
    const a = [...formed].sort((x, y) => overallGrasp(x.mastery) - overallGrasp(y.mastery))[0]
    const b = formed.find((o) => a.integrations.some((i) => i.conceptId === o.id)) ?? formed[1]
    if (a && b && a.id !== b.id) return [a, b]
  }
  return null
}

export const weakestOpenDimension = (c: Concept): Dimension => {
  const m = c.mastery
  const entries: [Dimension, number][] = [
    ['definition', m.definition],
    ['units', m.units],
    ['omission', m.omission],
    ['reduction', m.reduction],
    ['discrimination', m.discrimination],
    ['integration', m.integration],
  ]
  return entries.reduce((a, b) => (b[1] < a[1] ? b : a))[0]
}
