export type SourceKind = 'url' | 'upload' | 'note' | 'voice'
export type FormationStatus = 'proposed' | 'forming' | 'formed'
export type Dimension =
  | 'definition'
  | 'units'
  | 'omission'
  | 'reduction'
  | 'discrimination'
  | 'integration'

export type QuestionKind = 'mcq' | 'open'

export interface Source {
  id: string
  kind: SourceKind
  title: string
  original: string
  normalized: string
  capturedAt: string
  status: 'normalizing' | 'extracting' | 'ready'
}

export interface Unit {
  id: string
  label: string
  description: string
  perceptual: boolean
}

export interface OmittedMeasurement {
  dimension: string
  range: string
}

export interface IntegrationLink {
  conceptId: string
  relation: string
}

export interface Mastery {
  definition: number
  units: number
  omission: number
  reduction: number
  discrimination: number
  integration: number
  stabilityDays: number
  dueAt: string
  lastReviewedAt?: string
  reviewCount: number
  /** 0 = close to original form, 1 = varied, 2 = integrated with others */
  elaboration: number
}

export interface Concept {
  id: string
  name: string
  sourceIds: string[]
  domain: string
  units: Unit[]
  ccd: string
  retained: string
  omitted: OmittedMeasurement[]
  genus: string
  genusId?: string
  differentia: string
  definition: string
  reduction: string[]
  antiExamples: { label: string; why: string }[]
  hierarchyLevel: number
  position: { x: number; y: number }
  integrations: IntegrationLink[]
  mastery: Mastery
  formationStatus: FormationStatus
  formationStep: number
  createdAt: string
}

export interface McqChoice {
  id: string
  text: string
  correct: boolean
}

export interface Question {
  id: string
  conceptId: string
  kind: QuestionKind
  dimension: Dimension
  prompt: string
  hint?: string
  choices?: McqChoice[]
  expected: string[]
  /** companion concept for integration questions */
  withConceptId?: string
}

export interface TutorTurn {
  id: string
  question: Question
  answer: string
  grasp: number
  hits: string[]
  missing: string[]
  followUp?: string
  at: string
}

export interface TutorSession {
  id: string
  conceptIds: string[]
  turns: TutorTurn[]
  startedAt: string
  endedAt?: string
}

export interface CaptureDraft {
  kind: SourceKind
  title: string
  body: string
}

export type PipelineStage =
  | 'idle'
  | 'normalizing'
  | 'isolating'
  | 'omitting'
  | 'defining'
  | 'integrating'
  | 'ready'

export const DIMENSIONS: { key: Dimension; label: string; blurb: string }[] = [
  {
    key: 'definition',
    label: 'Definition',
    blurb: 'Genus and differentia, in the present context of knowledge.',
  },
  {
    key: 'units',
    label: 'Units',
    blurb: 'Concretes that belong — and that differ in measurement.',
  },
  {
    key: 'omission',
    label: 'Omission',
    blurb: 'What is retained, and which measurements are omitted.',
  },
  {
    key: 'reduction',
    label: 'Reduction',
    blurb: 'The chain back to the perceptual level.',
  },
  {
    key: 'discrimination',
    label: 'Discrimination',
    blurb: 'What is a unit, and what is not.',
  },
  {
    key: 'integration',
    label: 'Integration',
    blurb: 'How this concept stands among the others you hold.',
  },
]

export const FORMATION_STEPS = [
  'Units',
  'CCD',
  'Omission',
  'Genus & differentia',
  'Definition',
  'Reduction',
  'Integration',
] as const
