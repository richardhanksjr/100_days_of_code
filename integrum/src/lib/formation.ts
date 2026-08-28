import type { Concept, Mastery, Source, SourceKind, Unit } from '../types'

const id = (p: string) =>
  `${p}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`

const nowIso = () => new Date().toISOString()

const freshMastery = (): Mastery => {
  const due = new Date()
  due.setHours(8, 0, 0, 0)
  return {
    definition: 0.12,
    units: 0.12,
    omission: 0.08,
    reduction: 0.1,
    discrimination: 0.1,
    integration: 0.08,
    stabilityDays: 1,
    dueAt: due.toISOString(),
    reviewCount: 0,
    elaboration: 0,
  }
}

const STOP = new Set(
  'the a an and or of to in on for with from that this these those is are was were be been being as by at it its into over after before not but if then than so such can may will a about above after again'.split(
    ' ',
  ),
)

export const normalizeText = (raw: string): string =>
  raw
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20)

const nounPhrases = (text: string): string[] => {
  const words = text
    .replace(/[^A-Za-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
  const freq = new Map<string, number>()
  for (const w of words) {
    const k = w.toLowerCase()
    if (k.length < 5 || STOP.has(k) || /^\d+$/.test(k)) continue
    freq.set(k, (freq.get(k) ?? 0) + 1)
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([w]) => w[0].toUpperCase() + w.slice(1))
}

const titleFrom = (text: string) => {
  const first = text.split('\n').find((l) => l.trim()) ?? 'Untitled source'
  return first.replace(/^#+\s*/, '').slice(0, 88)
}

export interface FormationResult {
  source: Source
  concepts: Concept[]
}

export const formFromText = (
  kind: SourceKind,
  raw: string,
  titleHint?: string,
): FormationResult => {
  const original = raw.trim()
  const normalized = normalizeText(original)
  const title = (titleHint?.trim() || titleFrom(normalized)).slice(0, 96)
  const source: Source = {
    id: id('src'),
    kind,
    title,
    original,
    normalized,
    capturedAt: nowIso(),
    status: 'ready',
  }

  const names = nounPhrases(normalized)
  const sents = sentences(normalized)
  const primary = names[0] ?? title.split(' ')[0] ?? 'Idea'
  const secondary = names[1]

  const makeUnits = (name: string): Unit[] => {
    const hits = sents.filter((s) => s.toLowerCase().includes(name.toLowerCase())).slice(0, 3)
    if (hits.length) {
      return hits.map((h, i) => ({
        id: id('u'),
        label: h.slice(0, 64) + (h.length > 64 ? '…' : ''),
        description: h,
        perceptual: i === 0,
      }))
    }
    return [
      {
        id: id('u'),
        label: `A concrete drawn from “${title}”`,
        description: sents[0] ?? normalized.slice(0, 180),
        perceptual: true,
      },
    ]
  }

  const makeConcept = (
    name: string,
    x: number,
    related?: string,
  ): Concept => ({
    id: id('c'),
    name,
    sourceIds: [source.id],
    domain: 'Inbox',
    units: makeUnits(name),
    ccd: `The commensurable characteristic that unifies the units of ${name} as presented in this source. Verify against the concretes.`,
    retained: `The distinguishing work ${name} does, as the source describes it — not the accidental measurements.`,
    omitted: [
      { dimension: 'Scale / intensity', range: 'particular magnitudes in the source' },
      { dimension: 'Instance', range: 'which particular the author happened to cite' },
    ],
    genus: 'To be named — what wider class are these units in?',
    differentia: `What sets ${name} apart from the rest of that class, according to this source.`,
    definition: `${name} — proposed from the source. State genus and differentia in your own words before accepting.`,
    reduction: [
      sents[0] ?? 'Point to a concrete in the source.',
      'Ask: what would I perceive if this concept had no name yet?',
    ],
    antiExamples: [
      {
        label: 'A neighboring term in the same paragraph',
        why: 'If it does not share the distinguishing characteristic, it is not a unit.',
      },
    ],
    hierarchyLevel: 2,
    position: { x, y: 54 + Math.random() * 10 },
    integrations: related ? [{ conceptId: related, relation: 'co-occurs in the same source' }] : [],
    mastery: freshMastery(),
    formationStatus: 'proposed',
    formationStep: 0,
    createdAt: nowIso(),
  })

  const first = makeConcept(primary, 48 + Math.random() * 12)
  const concepts = [first]
  if (secondary && secondary.toLowerCase() !== primary.toLowerCase()) {
    const second = makeConcept(secondary, first.position.x + 14, first.id)
    first.integrations = [
      { conceptId: second.id, relation: 'co-occurs in the same source' },
    ]
    concepts.push(second)
  }

  return { source, concepts }
}

export const SAMPLE_INTAKES: {
  id: string
  kind: SourceKind
  label: string
  blurb: string
  title: string
  body: string
}[] = [
  {
    id: 'sample-photo',
    kind: 'url',
    label: 'Garden lecture',
    blurb: 'Photosynthesis from a walk and a talk.',
    title: 'A green leaf in the sun',
    body: `Photosynthesis is the process by which certain living organisms convert light energy into chemical energy, producing organic compounds from carbon dioxide and water and releasing oxygen. Chlorophyll is the pigment that absorbs the light.

I watched oak leaves at noon and Elodea bubbling in a jar. A solar panel is not photosynthesis. Cellular respiration is not photosynthesis either — it spends what photosynthesis stores.`,
  },
  {
    id: 'sample-itoe',
    kind: 'note',
    label: 'ITOE note',
    blurb: 'Measurement omission, in your own notebook.',
    title: 'Omission is not denial',
    body: `A concept is a mental integration of two or more units possessing the same distinguishing characteristic(s), with their particular measurements omitted.

Measurement omission does not mean the measurements do not exist. They exist as a range. The definition names genus and differentia and is contextual — it expands with knowledge, it does not flip.`,
  },
  {
    id: 'sample-interest',
    kind: 'note',
    label: 'Blank slate',
    blurb: 'Compound interest as a fresh capture.',
    title: 'Interest that compounds',
    body: `Compound interest is interest calculated on the initial principal and also on the accumulated interest of previous periods. A savings account that pays 5% annually on a growing balance is a unit of the concept; a one-time fee is not. The measurement omitted includes principal size, rate, and compounding frequency — within a range. The retained characteristic is that returns themselves become a base for further returns.

Simple interest, by contrast, is paid only on the original principal. Inflation is a related concept: it measures a decline in purchasing power, not a return on principal.`,
  },
]
