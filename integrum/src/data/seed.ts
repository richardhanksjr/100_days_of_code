import type { Concept, Source } from '../types'

const daysFromNow = (days: number) => {
  const d = new Date()
  d.setHours(8, 0, 0, 0)
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export const SEED_SOURCES: Source[] = [
  {
    id: 'src-itoe',
    kind: 'note',
    title: 'Notes from ITOE, Ch. 2 — Concept-Formation',
    original: `Rand: A concept is a mental integration of two or more units possessing the same distinguishing characteristic(s), with their particular measurements omitted.

The units are the concretes. The conceptual common denominator is the commensurable characteristic that makes integration possible. Measurement omission does not mean that the measurements do not exist — they exist, but they exist somewhere within a range, and that range is omitted from the concept.

A definition states the essential distinguishing characteristic of the units, in the form of genus and differentia. The genus locates the concept in a wider class; the differentia specifies what sets these units apart from the other members of that class.

Definitions are contextual. As knowledge grows, a definition may be expanded — not contradicted.`,
    normalized: `A concept is formed by isolating two or more existents as units of the same kind, identifying a conceptual common denominator (a characteristic reducible to a unit of measurement), and omitting the particular measurements of that characteristic while retaining it as such.

The definition of a concept identifies the essential distinguishing characteristic of its units, stated as genus (the wider class) and differentia (what distinguishes these units from other members of that class). Definitions are contextual: they expand with knowledge; they do not invert.

Measurement omission is not the denial of measurement. Every unit has a definite quantity. The concept retains the characteristic and omits the particular quantities, treating them as a range.`,
    capturedAt: daysFromNow(-11),
    status: 'ready',
  },
  {
    id: 'src-photo',
    kind: 'url',
    title: 'A green leaf in the sun — notes on photosynthesis',
    original: `Watched a lecture and walked the garden. Oak leaves, pondweed bubbling in the water, a diagram of chloroplasts.

Photosynthesis is the process by which certain living organisms convert light energy into chemical energy, producing organic compounds from carbon dioxide and water and releasing oxygen. Chlorophyll is the pigment that absorbs the light. The light-dependent reactions capture photons; the Calvin cycle fixes carbon.

It is not the same as a solar panel, and it is not the same as respiration — respiration oxidizes those organics and releases the energy.`,
    normalized: `Photosynthesis is a metabolic process in living organisms that converts light energy into chemical energy, synthesizing organic compounds from carbon dioxide and water (typically releasing oxygen).

Units observed: an oak leaf in direct sun; Elodea in a jar producing visible oxygen bubbles; a diagram of a chloroplast showing thylakoid membranes.

Means: chlorophyll and related pigments absorb particular wavelengths of light. Two stages: light-dependent reactions (photon capture, electron transport, ATP/NADPH) and carbon fixation (Calvin cycle).

Standing against: a photovoltaic panel (not a living metabolic process); combustion; cellular respiration, which is the complementary catabolic process that oxidizes the organics photosynthesis stores.`,
    capturedAt: daysFromNow(-4),
    status: 'ready',
  },
  {
    id: 'src-resp',
    kind: 'url',
    title: 'Cellular respiration — the other half of the ledger',
    original: `Respiration in cells: glycolysis, Krebs cycle, electron transport chain. Glucose + oxygen → CO2 + water + ATP. Happens in mitochondria of eukaryotes. Plants do this too — they photosynthesize and they respire.

The lecture kept saying "the opposite of photosynthesis" which is sloppy. They share intermediates and reverse the carbon/oxygen ledger, but they are not the same process run backwards.`,
    normalized: `Cellular respiration is a metabolic process by which living cells oxidize organic compounds (commonly glucose) to release usable chemical energy (ATP), typically consuming oxygen and producing carbon dioxide and water.

Major stages: glycolysis (cytosol), the citric acid cycle, and oxidative phosphorylation via an electron transport chain (mitochondrial inner membrane in eukaryotes).

Relation to photosynthesis: complementary, not identical-in-reverse. Photosynthesis stores light energy in organics and O2; respiration releases that energy by oxidizing those organics. Plants perform both. The shared currency is the carbon-energy ledger of the cell, not a single reversible reaction.`,
    capturedAt: daysFromNow(-1),
    status: 'ready',
  },
]

export const SEED_CONCEPTS: Concept[] = [
  {
    id: 'c-concept',
    name: 'Concept',
    sourceIds: ['src-itoe'],
    domain: 'Epistemology',
    units: [
      {
        id: 'u-table',
        label: 'Table',
        description: 'A first-level concept formed from particular tables.',
        perceptual: false,
      },
      {
        id: 'u-photo',
        label: 'Photosynthesis',
        description: 'A higher-order scientific concept.',
        perceptual: false,
      },
      {
        id: 'u-justice',
        label: 'Justice',
        description: 'An abstraction from abstractions, still a concept.',
        perceptual: false,
      },
    ],
    ccd: 'Mental integrations of units sharing a distinguishing characteristic, with particular measurements omitted.',
    retained: 'Integration of units by a commensurable characteristic.',
    omitted: [
      { dimension: 'Order of abstraction', range: 'first-level to philosophical' },
      { dimension: 'Domain', range: 'perceptual objects to moral-political' },
      { dimension: 'Number of units subsumed', range: 'two to open-ended' },
    ],
    genus: 'Cognitive product',
    differentia:
      'A mental integration of two or more units possessing the same distinguishing characteristic(s), with particular measurements omitted.',
    definition:
      'A mental integration of two or more units possessing the same distinguishing characteristic(s), with their particular measurements omitted.',
    reduction: [
      'A concept is a mental integration (an act you perform).',
      'Integration requires units — particular existents regarded as members of a kind.',
      'You can point to this table, that table; you cannot point to "tableness" apart from them.',
    ],
    antiExamples: [
      {
        label: 'A proper name',
        why: 'Names a particular, not a kind. "Athens" is not a concept.',
      },
      {
        label: 'A floating abstraction',
        why: 'Words detached from units and from reduction to the perceptual.',
      },
    ],
    hierarchyLevel: 4,
    position: { x: 22, y: 16 },
    integrations: [
      { conceptId: 'c-unit', relation: 'requires units as its material' },
      { conceptId: 'c-omission', relation: 'formed by measurement omission' },
      { conceptId: 'c-definition', relation: 'identified by a definition' },
    ],
    mastery: {
      definition: 0.86,
      units: 0.8,
      omission: 0.74,
      reduction: 0.7,
      discrimination: 0.82,
      integration: 0.68,
      stabilityDays: 8,
      dueAt: daysFromNow(5),
      lastReviewedAt: daysFromNow(-3),
      reviewCount: 6,
      elaboration: 1,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-11),
  },
  {
    id: 'c-unit',
    name: 'Unit',
    sourceIds: ['src-itoe'],
    domain: 'Epistemology',
    units: [
      {
        id: 'u-this-table',
        label: 'This oak table',
        description: 'A particular existent regarded as a member of "table".',
        perceptual: true,
      },
      {
        id: 'u-that-leaf',
        label: 'That oak leaf',
        description: 'A particular regarded as a member of "leaf" or of "photosynthesizer".',
        perceptual: true,
      },
    ],
    ccd: 'An existent regarded as a separate member of a group of two or more similar members.',
    retained: 'Membership in a kind; separateness as a countable this.',
    omitted: [
      { dimension: 'Which kind', range: 'any concept whose units they are' },
      { dimension: 'Scale', range: 'a grain of sand to a galaxy, as units of their kinds' },
    ],
    genus: 'Existential status in cognition',
    differentia:
      'An existent regarded as a separate member of a group of similar members.',
    definition:
      'An existent regarded as a separate member of a group of two or more similar members.',
    reduction: [
      'You perceive this, and that.',
      'You regard them as two of a kind — two tables, two leaves.',
      'Each is a unit of the concept you are forming.',
    ],
    antiExamples: [
      {
        label: 'An undifferentiated blur',
        why: 'If you cannot isolate a this, you do not yet have a unit.',
      },
    ],
    hierarchyLevel: 3,
    position: { x: 12, y: 38 },
    integrations: [
      { conceptId: 'c-concept', relation: 'material of a concept' },
      { conceptId: 'c-omission', relation: 'units differ in omitted measurements' },
    ],
    mastery: {
      definition: 0.78,
      units: 0.84,
      omission: 0.6,
      reduction: 0.72,
      discrimination: 0.75,
      integration: 0.58,
      stabilityDays: 5,
      dueAt: daysFromNow(2),
      lastReviewedAt: daysFromNow(-2),
      reviewCount: 4,
      elaboration: 1,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-11),
  },
  {
    id: 'c-omission',
    name: 'Measurement omission',
    sourceIds: ['src-itoe'],
    domain: 'Epistemology',
    units: [
      {
        id: 'u-table-omission',
        label: 'Forming "table"',
        description:
          'Length, height, number of legs omitted within a range; a flat surface supporting objects retained.',
        perceptual: false,
      },
      {
        id: 'u-photo-omission',
        label: 'Forming "photosynthesis"',
        description:
          'Organism, light intensity, pigment mix omitted; light-to-chemical conversion in a living process retained.',
        perceptual: false,
      },
    ],
    ccd: 'The treatment of a quantitative characteristic as a range, retaining the characteristic as such.',
    retained:
      'The distinguishing characteristic exists and is commensurable; particular quantities are not specified.',
    omitted: [
      {
        dimension: 'Which characteristic is measured',
        range: 'shape, mass, wavelength, intensity, virtue…',
      },
      {
        dimension: 'Width of the range',
        range: 'narrow (adult human height) to vast (distance)',
      },
    ],
    genus: 'Method of concept-formation',
    differentia:
      'Retains a commensurable characteristic while omitting its particular measurements, treating them as a range.',
    definition:
      'The method of forming a concept by retaining a distinguishing characteristic and omitting the particular measurements of that characteristic, which exist as a range among the units.',
    reduction: [
      'You see two tables of different sizes.',
      'You can measure each — this one is 80 cm high, that one 72.',
      'To form "table" you keep "supporting surface of a certain kind" and do not specify the centimeters.',
      'The centimeters are real. They are omitted, not denied.',
    ],
    antiExamples: [
      {
        label: 'Ignoring differences as if they were unreal',
        why: 'Omission is not skepticism about quantity. Measurements exist.',
      },
      {
        label: 'Dropping the characteristic itself',
        why: 'If you omit the distinguishing characteristic, you have no concept — only a blur.',
      },
    ],
    hierarchyLevel: 3,
    position: { x: 30, y: 34 },
    integrations: [
      { conceptId: 'c-concept', relation: 'the formative act of a concept' },
      { conceptId: 'c-unit', relation: 'what differs among units' },
      { conceptId: 'c-definition', relation: 'what a definition must not freeze as a single quantity' },
    ],
    mastery: {
      definition: 0.55,
      units: 0.62,
      omission: 0.48,
      reduction: 0.5,
      discrimination: 0.58,
      integration: 0.4,
      stabilityDays: 2,
      dueAt: daysFromNow(0),
      lastReviewedAt: daysFromNow(-1),
      reviewCount: 3,
      elaboration: 0,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-10),
  },
  {
    id: 'c-definition',
    name: 'Definition',
    sourceIds: ['src-itoe'],
    domain: 'Epistemology',
    units: [
      {
        id: 'u-def-table',
        label: '"A piece of furniture consisting of a flat, level surface…"',
        description: 'A first-level definition by function and genus.',
        perceptual: false,
      },
      {
        id: 'u-def-photo',
        label: 'Definition of photosynthesis',
        description: 'Genus: metabolic process. Differentia: converts light to stored chemical energy in organics.',
        perceptual: false,
      },
    ],
    ccd: 'A statement identifying the essential distinguishing characteristic of a concept’s units.',
    retained: 'Genus plus differentia; essential characteristic in a given context of knowledge.',
    omitted: [
      { dimension: 'Verbal form', range: 'one sentence to a scientific paragraph' },
      { dimension: 'Context of knowledge', range: 'child to specialist — definitions expand' },
    ],
    genus: 'Statement of identity',
    differentia:
      'Identifies the essential distinguishing characteristic of the units of a concept, typically as genus and differentia.',
    definition:
      'A statement that identifies the essential distinguishing characteristic of the units subsumed under a concept, in the form of genus and differentia, relative to a context of knowledge.',
    reduction: [
      'You have a concept (a kind).',
      'You need to keep it distinguished from neighboring kinds.',
      'You name the wider class (genus) and the difference (differentia).',
      'You can test a definition by asking: does it include all units and exclude the rest?',
    ],
    antiExamples: [
      {
        label: 'A dictionary cluster of synonyms',
        why: 'Synonyms do not isolate an essence; they shuffle words.',
      },
      {
        label: 'An exhaustive list of units',
        why: 'A concept is open-ended. A list is not a definition.',
      },
    ],
    hierarchyLevel: 3,
    position: { x: 34, y: 52 },
    integrations: [
      { conceptId: 'c-concept', relation: 'identifies a concept' },
      { conceptId: 'c-omission', relation: 'must not smuggle omitted measurements back in as the essence' },
    ],
    mastery: {
      definition: 0.7,
      units: 0.66,
      omission: 0.52,
      reduction: 0.6,
      discrimination: 0.64,
      integration: 0.5,
      stabilityDays: 4,
      dueAt: daysFromNow(1),
      lastReviewedAt: daysFromNow(-3),
      reviewCount: 3,
      elaboration: 1,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-10),
  },
  {
    id: 'c-metabolism',
    name: 'Metabolism',
    sourceIds: ['src-photo', 'src-resp'],
    domain: 'Biology',
    units: [
      {
        id: 'u-photo-as-unit',
        label: 'Photosynthesis',
        description: 'Anabolic capture of light into organics.',
        perceptual: false,
      },
      {
        id: 'u-resp-as-unit',
        label: 'Cellular respiration',
        description: 'Catabolic release of energy from organics.',
        perceptual: false,
      },
    ],
    ccd: 'The set of chemical processes by which a living organism maintains itself.',
    retained: 'Living chemical self-maintenance: building up and breaking down compounds for the organism’s life.',
    omitted: [
      { dimension: 'Direction', range: 'anabolic to catabolic' },
      { dimension: 'Organism', range: 'bacterium to oak' },
      { dimension: 'Energy source', range: 'light, chemicals, ingested organics' },
    ],
    genus: 'Life process',
    differentia:
      'The organized chemical activity by which an organism builds, maintains, and fuels itself.',
    definition:
      'The organized set of chemical processes by which a living organism builds, maintains, and fuels itself.',
    reduction: [
      'A living thing persists by doing work — it is not a static rock.',
      'That work is chemical: food, air, light, waste.',
      'The sum of those chemical processes is metabolism.',
    ],
    antiExamples: [
      {
        label: 'Rusting of iron',
        why: 'Oxidation without a living organism’s self-maintaining organization.',
      },
    ],
    hierarchyLevel: 3,
    position: { x: 72, y: 22 },
    integrations: [
      { conceptId: 'c-photo', relation: 'genus of photosynthesis' },
      { conceptId: 'c-resp', relation: 'genus of cellular respiration' },
    ],
    mastery: {
      definition: 0.6,
      units: 0.58,
      omission: 0.45,
      reduction: 0.5,
      discrimination: 0.55,
      integration: 0.42,
      stabilityDays: 3,
      dueAt: daysFromNow(0),
      lastReviewedAt: daysFromNow(-2),
      reviewCount: 2,
      elaboration: 1,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-4),
  },
  {
    id: 'c-photo',
    name: 'Photosynthesis',
    sourceIds: ['src-photo'],
    domain: 'Biology',
    units: [
      {
        id: 'u-oak',
        label: 'Oak leaf in noon sun',
        description: 'A first-level, perceptual unit: green tissue facing light.',
        perceptual: true,
      },
      {
        id: 'u-elodea',
        label: 'Elodea bubbling in a jar',
        description: 'Visible oxygen production from an aquatic plant.',
        perceptual: true,
      },
      {
        id: 'u-cyano',
        label: 'Cyanobacteria',
        description: 'Prokaryotic photosynthesizers; still units of the same concept.',
        perceptual: false,
      },
    ],
    ccd: 'Conversion of light energy into stored chemical energy by a living organism.',
    retained:
      'A living metabolic process that uses light to synthesize organic compounds from carbon dioxide (typically releasing oxygen).',
    omitted: [
      { dimension: 'Organism', range: 'cyanobacteria to oak' },
      { dimension: 'Light intensity and spectrum', range: 'deep shade to full sun; various pigments' },
      { dimension: 'Pathway', range: 'C3, C4, CAM' },
      { dimension: 'Scale', range: 'a chloroplast to a forest canopy' },
    ],
    genus: 'Metabolic process',
    genusId: 'c-metabolism',
    differentia:
      'Converts light energy into chemical energy, synthesizing organic compounds from carbon dioxide and water.',
    definition:
      'A metabolic process by which living organisms convert light energy into chemical energy, synthesizing organic compounds from carbon dioxide and water.',
    reduction: [
      'You can see a green leaf in the sun, and pondweed releasing bubbles.',
      'Those bubbles are oxygen; the leaf is doing chemical work with light.',
      'The same kind of work is done by algae and cyanobacteria, at other measurements.',
      'The concept names that kind of work, not a particular leaf.',
    ],
    antiExamples: [
      {
        label: 'A solar panel',
        why: 'Converts light to electricity, not a living metabolic synthesis of organics.',
      },
      {
        label: 'Cellular respiration',
        why: 'Releases stored chemical energy; it does not capture light to build organics.',
      },
      {
        label: 'A bonfire',
        why: 'Oxidation of organics, not light-driven synthesis in an organism.',
      },
    ],
    hierarchyLevel: 2,
    position: { x: 64, y: 48 },
    integrations: [
      { conceptId: 'c-metabolism', relation: 'unit of metabolism (anabolic)' },
      { conceptId: 'c-resp', relation: 'complements respiration on the carbon-energy ledger' },
      { conceptId: 'c-chloro', relation: 'uses chlorophyll as a means of capturing light' },
      { conceptId: 'c-omission', relation: 'formed by omitting organism, intensity, pathway' },
    ],
    mastery: {
      definition: 0.52,
      units: 0.7,
      omission: 0.44,
      reduction: 0.58,
      discrimination: 0.6,
      integration: 0.35,
      stabilityDays: 2,
      dueAt: daysFromNow(0),
      lastReviewedAt: daysFromNow(-1),
      reviewCount: 2,
      elaboration: 0,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-4),
  },
  {
    id: 'c-chloro',
    name: 'Chlorophyll',
    sourceIds: ['src-photo'],
    domain: 'Biology',
    units: [
      {
        id: 'u-chl-a',
        label: 'Chlorophyll a',
        description: 'The primary pigment in plants and cyanobacteria.',
        perceptual: false,
      },
      {
        id: 'u-green',
        label: 'The green of a leaf',
        description: 'Perceptual: reflected green, absorbed red/blue.',
        perceptual: true,
      },
    ],
    ccd: 'A pigment molecule that absorbs particular wavelengths of light for photosynthetic capture.',
    retained: 'Light-absorbing pigment used in photosynthesis.',
    omitted: [
      { dimension: 'Molecular variant', range: 'a, b, c, d, f' },
      { dimension: 'Organism', range: 'plants, algae, cyanobacteria' },
    ],
    genus: 'Pigment',
    differentia:
      'Absorbs light (chiefly red and blue) to drive photosynthetic energy capture, reflecting green.',
    definition:
      'A pigment that absorbs particular wavelengths of light to drive photosynthetic energy capture in living organisms.',
    reduction: [
      'A leaf looks green.',
      'Green is what is reflected; red and blue are absorbed.',
      'The absorbing substance is chlorophyll, in chloroplasts you can see as green grain under a microscope.',
    ],
    antiExamples: [
      {
        label: 'Hemoglobin',
        why: 'A pigment that binds oxygen, not a photosynthetic antenna.',
      },
    ],
    hierarchyLevel: 1,
    position: { x: 80, y: 68 },
    integrations: [
      { conceptId: 'c-photo', relation: 'means of light capture in photosynthesis' },
    ],
    mastery: {
      definition: 0.72,
      units: 0.7,
      omission: 0.55,
      reduction: 0.78,
      discrimination: 0.68,
      integration: 0.6,
      stabilityDays: 6,
      dueAt: daysFromNow(3),
      lastReviewedAt: daysFromNow(-4),
      reviewCount: 3,
      elaboration: 1,
    },
    formationStatus: 'formed',
    formationStep: 7,
    createdAt: daysFromNow(-4),
  },
  {
    id: 'c-resp',
    name: 'Cellular respiration',
    sourceIds: ['src-resp'],
    domain: 'Biology',
    units: [
      {
        id: 'u-muscle',
        label: 'A working muscle cell',
        description: 'Oxidizes glucose to pay for contraction.',
        perceptual: false,
      },
      {
        id: 'u-plant-night',
        label: 'A plant cell at night',
        description: 'Still respires, though it is not photosynthesizing.',
        perceptual: false,
      },
    ],
    ccd: 'Oxidation of organic compounds in a living cell to yield usable energy (ATP).',
    retained:
      'A living metabolic process that releases chemical energy from organics, typically using oxygen.',
    omitted: [
      { dimension: 'Organism', range: 'bacterium to mammal' },
      { dimension: 'Substrate', range: 'glucose, fats, other organics' },
      { dimension: 'Aerobicity', range: 'aerobic to various fermentations (border)' },
    ],
    genus: 'Metabolic process',
    genusId: 'c-metabolism',
    differentia:
      'Oxidizes organic compounds to release usable chemical energy, typically consuming oxygen and producing carbon dioxide and water.',
    definition:
      'A metabolic process by which living cells oxidize organic compounds to release usable chemical energy (ATP), typically consuming oxygen.',
    reduction: [
      'You breathe. Animals take in oxygen and give off carbon dioxide.',
      'A germinating seed in a closed jar will fog limewater — CO2 from living oxidation.',
      'The same kind of cellular work occurs in plants, including at night.',
    ],
    antiExamples: [
      {
        label: 'Photosynthesis',
        why: 'Stores light as organics; it does not oxidize them for ATP as its essence.',
      },
      {
        label: 'A candle flame',
        why: 'Oxidation without cellular, enzymatic, ATP-yielding organization.',
      },
    ],
    hierarchyLevel: 2,
    position: { x: 78, y: 46 },
    integrations: [
      { conceptId: 'c-metabolism', relation: 'unit of metabolism (catabolic)' },
      { conceptId: 'c-photo', relation: 'complements photosynthesis; not merely its reverse' },
    ],
    mastery: {
      definition: 0.28,
      units: 0.34,
      omission: 0.2,
      reduction: 0.22,
      discrimination: 0.3,
      integration: 0.18,
      stabilityDays: 1,
      dueAt: daysFromNow(0),
      lastReviewedAt: undefined,
      reviewCount: 0,
      elaboration: 0,
    },
    formationStatus: 'forming',
    formationStep: 4,
    createdAt: daysFromNow(-1),
  },
]
