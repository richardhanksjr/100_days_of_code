import { overallGrasp } from '../lib/srs'
import { DIMENSIONS } from '../types'
import type { Concept } from '../types'
import { GraspBar } from './ui'

export const MasteryGrid = ({ concept }: { concept: Concept }) => (
  <div className="grid gap-3">
    {DIMENSIONS.map((d) => (
      <GraspBar key={d.key} label={d.label} value={concept.mastery[d.key]} />
    ))}
    <GraspBar label="Overall" value={overallGrasp(concept.mastery)} />
  </div>
)
