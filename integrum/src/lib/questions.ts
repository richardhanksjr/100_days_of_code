import type { Concept, Question } from '../types'

const qid = (conceptId: string, tag: string) => `${conceptId}:${tag}`

export const questionsFor = (concept: Concept, all: Concept[]): Question[] => {
  const others = all.filter((c) => c.id !== concept.id)
  const related = others.filter((c) =>
    concept.integrations.some((i) => i.conceptId === c.id),
  )
  const partner = related[0] ?? others[0]
  const unit = concept.units[0]
  const anti = concept.antiExamples[0]
  const omitted = concept.omitted[0]
  const qs: Question[] = []

  qs.push({
    id: qid(concept.id, 'definition'),
    conceptId: concept.id,
    kind: 'open',
    dimension: 'definition',
    prompt: `Define ${concept.name} by genus and differentia. What wider class is it in, and what sets its units apart?`,
    hint: 'Genus first, then the distinguishing characteristic — not a list of examples.',
    expected: [
      concept.genus,
      concept.differentia.split(' ').slice(0, 8).join(' '),
      'genus',
      'differentia',
    ],
  })

  qs.push({
    id: qid(concept.id, 'omission-open'),
    conceptId: concept.id,
    kind: 'open',
    dimension: 'omission',
    prompt: `When you form the concept ${concept.name}, which measurements are omitted? What is retained?`,
    hint: 'Omission is not denial. The quantities exist as a range.',
    expected: [
      omitted?.dimension ?? 'measurement',
      'range',
      'retained',
      concept.retained.split(' ').slice(0, 6).join(' '),
    ],
  })

  qs.push({
    id: qid(concept.id, 'units'),
    conceptId: concept.id,
    kind: 'open',
    dimension: 'units',
    prompt: `Name two units of ${concept.name} that differ in measurement but remain units of the same concept. What differs?`,
    expected: concept.units.slice(0, 2).map((u) => u.label.split(' ')[0] ?? u.label),
  })

  qs.push({
    id: qid(concept.id, 'reduction'),
    conceptId: concept.id,
    kind: 'open',
    dimension: 'reduction',
    prompt: `Reduce ${concept.name} to the perceptual level. What would you point to, or what first-level facts does it rest on?`,
    expected: concept.reduction.slice(0, 2).map((r) => r.split(' ').slice(0, 5).join(' ')),
  })

  if (unit && anti) {
    qs.push({
      id: qid(concept.id, 'discrimination'),
      conceptId: concept.id,
      kind: 'mcq',
      dimension: 'discrimination',
      prompt: `Which of these is a unit of ${concept.name}?`,
      choices: [
        { id: 'a', text: unit.label, correct: true },
        { id: 'b', text: anti.label, correct: false },
        {
          id: 'c',
          text: others[0]?.name ?? 'A proper name of a particular',
          correct: false,
        },
        {
          id: 'd',
          text: 'Whatever I currently feel belongs',
          correct: false,
        },
      ],
      expected: [unit.label],
    })
  }

  if (partner) {
    const link = concept.integrations.find((i) => i.conceptId === partner.id)
    qs.push({
      id: qid(concept.id, `integration-${partner.id}`),
      conceptId: concept.id,
      kind: 'open',
      dimension: 'integration',
      prompt: `How does ${concept.name} stand in relation to ${partner.name}? What is the same, and what is not?`,
      withConceptId: partner.id,
      expected: [
        partner.name,
        link?.relation.split(' ')[0] ?? 'relate',
        concept.genus,
      ],
    })
  }

  qs.push({
    id: qid(concept.id, 'omission-mcq'),
    conceptId: concept.id,
    kind: 'mcq',
    dimension: 'omission',
    prompt: `Measurement omission, applied to ${concept.name}, means:`,
    choices: [
      {
        id: 'a',
        text: 'The distinguishing characteristic is retained; particular quantities exist as a range and are not specified.',
        correct: true,
      },
      {
        id: 'b',
        text: 'Measurements are unreal or subjective, so we may ignore them.',
        correct: false,
      },
      {
        id: 'c',
        text: 'We list every measurement of every unit so nothing is left out.',
        correct: false,
      },
      {
        id: 'd',
        text: 'We replace the concept with a single typical example.',
        correct: false,
      },
    ],
    expected: ['retained', 'range'],
  })

  return qs
}

export const pickQuestion = (
  concept: Concept,
  all: Concept[],
  seenIds: string[],
  preferIntegration: boolean,
): Question => {
  const bank = questionsFor(concept, all)
  const preferDim = preferIntegration
    ? 'integration'
    : weakestDimension(concept)
  const ranked = [...bank].sort((a, b) => {
    const aw = (a.dimension === preferDim ? -2 : 0) + (seenIds.includes(a.id) ? 3 : 0)
    const bw = (b.dimension === preferDim ? -2 : 0) + (seenIds.includes(b.id) ? 3 : 0)
    return aw - bw
  })
  return ranked[0] ?? bank[0]
}

export const weakestDimension = (concept: Concept) => {
  const m = concept.mastery
  const entries = [
    ['definition', m.definition],
    ['units', m.units],
    ['omission', m.omission],
    ['reduction', m.reduction],
    ['discrimination', m.discrimination],
    ['integration', m.integration],
  ] as const
  return entries.reduce((a, b) => (b[1] < a[1] ? b : a))[0]
}
