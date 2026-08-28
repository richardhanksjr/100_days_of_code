import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useIntegrum } from '../store'
import { isDue, overallGrasp } from '../lib/srs'
import type { Concept } from '../types'
import { Chip, Kicker } from '../components/ui'

const BANDS = [
  { y: 8, label: 'Abstractions from abstractions' },
  { y: 32, label: 'Higher-order' },
  { y: 54, label: 'First-level' },
  { y: 78, label: 'Near the perceptual' },
]

export const LandscapePage = () => {
  const concepts = useIntegrum((s) => s.concepts)
  const [hover, setHover] = useState<string | null>()
  const domains = useMemo(() => [...new Set(concepts.map((c) => c.domain))], [concepts])
  const nav = useNavigate()

  return (
    <div className="flex min-h-[calc(100svh-8rem)] flex-col lg:h-svh">
      <header className="flex flex-col gap-4 border-b border-rule px-5 py-5 md:flex-row md:items-end md:justify-between md:px-8 md:py-6">
        <div>
          <Kicker>Spatial partition</Kicker>
          <h1 className="serif mt-1 text-[32px] leading-none">The landscape of what you hold.</h1>
          <p className="mt-2 max-w-2xl text-[14px] text-ink-2">
            Vertical: depth of abstraction, and over time a deeper grasp of the same concept.
            Horizontal: integration across kinds. A due concept pulses. Size is how firmly it is
            held.
          </p>
        </div>
        <div className="flex gap-3 font-mono text-[10px] uppercase tracking-wider text-ink-3">
          {domains.map((d) => (
            <span key={d} className="flex items-center gap-1.5">
              <i
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: domainColor(d) }}
              />
              {d}
            </span>
          ))}
        </div>
      </header>

      <div className="relative min-h-[480px] flex-1 landscape-grid">
        <svg viewBox="0 0 1000 720" className="h-full w-full">
          {BANDS.map((b) => (
            <g key={b.label}>
              <line
                x1="56"
                x2="980"
                y1={b.y * 7.2}
                y2={b.y * 7.2}
                stroke="#d4cbba"
                strokeDasharray="3 8"
              />
              <text
                x="24"
                y={b.y * 7.2 - 8}
                fill="#7a7268"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                transform={`rotate(-90 24 ${b.y * 7.2 - 8})`}
              >
                {b.label}
              </text>
            </g>
          ))}

          {concepts.flatMap((c) =>
            c.integrations
              .map((i) => {
                const o = concepts.find((x) => x.id === i.conceptId)
                if (!o) return null
                return (
                  <line
                    key={`${c.id}-${o.id}`}
                    x1={c.position.x * 10}
                    y1={c.position.y * 7.2}
                    x2={o.position.x * 10}
                    y2={o.position.y * 7.2}
                    stroke={hover === c.id || hover === o.id ? '#8c5a32' : '#c9bfae'}
                    strokeWidth={hover === c.id || hover === o.id ? 1.6 : 1}
                  />
                )
              })
              .filter(Boolean),
          )}

          {concepts.map((c) => (
            <Node
              key={c.id}
              concept={c}
              hot={hover === c.id}
              onEnter={() => setHover(c.id)}
              onLeave={() => setHover(null)}
              onOpen={() => nav(`/library/${c.id}`)}
            />
          ))}
        </svg>

        {hover && (
          <HoverCard concept={concepts.find((c) => c.id === hover)!} />
        )}
      </div>
    </div>
  )
}

const Node = ({
  concept,
  hot,
  onEnter,
  onLeave,
  onOpen,
}: {
  concept: Concept
  hot: boolean
  onEnter: () => void
  onLeave: () => void
  onOpen: () => void
}) => {
  const g = overallGrasp(concept.mastery)
  const r = 10 + g * 18
  const due = isDue(concept.mastery.dueAt) && concept.formationStatus === 'formed'
  const cx = concept.position.x * 10
  const cy = concept.position.y * 7.2
  return (
    <g
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onOpen}
      className="cursor-pointer"
    >
        {due && (
          <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke="#b8733d" strokeWidth="1" className="due-pulse" />
        )}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={concept.formationStatus === 'formed' ? domainColor(concept.domain) : '#f8f3ea'}
          stroke="#1c1814"
          strokeWidth={hot ? 1.8 : 1.1}
          opacity={concept.formationStatus === 'formed' ? 0.92 : 0.7}
        />
        <text
          x={cx}
          y={cy + r + 16}
          textAnchor="middle"
          fill="#1c1814"
          fontSize={hot ? 14 : 12}
          fontFamily="Fraunces, Georgia, serif"
        >
          {concept.name}
        </text>
    </g>
  )
}

const HoverCard = ({ concept }: { concept: Concept }) => (
  <div className="pointer-events-none absolute bottom-6 right-6 w-80 paper-raised border border-rule p-4">
    <div className="flex gap-2">
      <Chip>{concept.domain}</Chip>
      {concept.formationStatus !== 'formed' && <Chip tone="form">forming</Chip>}
      {isDue(concept.mastery.dueAt) && concept.formationStatus === 'formed' && (
        <Chip tone="due">due</Chip>
      )}
    </div>
    <h2 className="serif mt-2 text-xl">{concept.name}</h2>
    <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">{concept.definition}</p>
    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-3">
      Grasp {Math.round(overallGrasp(concept.mastery) * 100)} · {concept.integrations.length} links
    </p>
  </div>
)

const domainColor = (d: string) => {
  if (d === 'Epistemology') return '#3a5366'
  if (d === 'Biology') return '#2c4a3e'
  if (d === 'Economics') return '#8c5a32'
  return '#7a7268'
}
