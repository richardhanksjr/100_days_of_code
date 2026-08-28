import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useIntegrum } from '../store'
import { formatDue, overallGrasp } from '../lib/srs'
import { MasteryGrid } from '../components/MasteryGrid'
import { Button, Chip, Kicker, Panel } from '../components/ui'

export const DossierPage = () => {
  const { id } = useParams()
  const concept = useIntegrum((s) => s.concepts.find((c) => c.id === id))
  const all = useIntegrum((s) => s.concepts)
  const sources = useIntegrum((s) => s.sources)

  if (!concept) {
    return (
      <div className="px-8 py-16">
        <p>That concept is not on the desk.</p>
        <Link to="/library" className="text-bronze">
          Back to the library
        </Link>
      </div>
    )
  }

  const srcs = sources.filter((s) => concept.sourceIds.includes(s.id))
  const related = concept.integrations
    .map((i) => ({ ...i, c: all.find((x) => x.id === i.conceptId) }))
    .filter((x) => x.c)

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-10">
      <div className="flex items-start justify-between gap-6 border-b border-rule pb-8">
        <div>
          <div className="flex items-center gap-2">
            <Chip>{concept.domain}</Chip>
            <Chip tone={concept.formationStatus === 'formed' ? 'held' : 'form'}>
              {concept.formationStatus}
            </Chip>
            <Chip tone="due">{formatDue(concept.mastery.dueAt)}</Chip>
          </div>
          <h1 className="serif mt-3 text-[44px] leading-none">{concept.name}</h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{concept.definition}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          <Link to={`/tutor/${concept.id}`}>
            <Button tone="bronze" className="w-full">
              Socratic session
            </Button>
          </Link>
          <Link to={`/form/${concept.id}`}>
            <Button tone="paper" className="w-full">
              Revisit formation
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <Apparatus n="01" title="Units">
            <ul className="space-y-3">
              {concept.units.map((u) => (
                <li key={u.id}>
                  <div className="flex items-center gap-2">
                    <span className="serif text-lg">{u.label}</span>
                    {u.perceptual && <Chip>perceptual</Chip>}
                  </div>
                  <p className="text-[13.5px] text-ink-2">{u.description}</p>
                </li>
              ))}
            </ul>
          </Apparatus>

          <Apparatus n="02" title="Conceptual common denominator">
            <p className="text-[15px] leading-relaxed">{concept.ccd}</p>
          </Apparatus>

          <Apparatus n="03" title="Measurement omission">
            <p className="text-[15px] leading-relaxed">
              <span className="text-ink-3">Retained. </span>
              {concept.retained}
            </p>
            <ul className="mt-3 divide-y divide-rule">
              {concept.omitted.map((o) => (
                <li key={o.dimension} className="flex justify-between gap-4 py-2 text-[13.5px]">
                  <span>{o.dimension}</span>
                  <span className="text-ink-3">{o.range}</span>
                </li>
              ))}
            </ul>
          </Apparatus>

          <Apparatus n="04" title="Genus & differentia">
            <p>
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">Genus </span>
              {concept.genusId ? (
                <Link to={`/library/${concept.genusId}`} className="text-bronze">
                  {concept.genus}
                </Link>
              ) : (
                concept.genus
              )}
            </p>
            <p className="mt-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                Differentia{' '}
              </span>
              {concept.differentia}
            </p>
          </Apparatus>

          <Apparatus n="05" title="Reduction">
            <ol className="space-y-2">
              {concept.reduction.map((r, i) => (
                <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed">
                  <span className="font-mono text-[11px] text-ink-4">{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
          </Apparatus>

          <Apparatus n="06" title="Not a unit">
            <ul className="space-y-2">
              {concept.antiExamples.map((a) => (
                <li key={a.label}>
                  <span className="serif text-[17px]">{a.label}. </span>
                  <span className="text-[14px] text-ink-2">{a.why}</span>
                </li>
              ))}
            </ul>
          </Apparatus>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Panel>
            <Kicker>Grasp · {Math.round(overallGrasp(concept.mastery) * 100)}</Kicker>
            <div className="mt-4">
              <MasteryGrid concept={concept} />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Stability {concept.mastery.stabilityDays}d · reviews {concept.mastery.reviewCount} ·
              elaboration {concept.mastery.elaboration}
            </p>
          </Panel>

          <Panel>
            <Kicker>Integrations</Kicker>
            <ul className="mt-3 space-y-3">
              {related.map((r) => (
                <li key={r.conceptId}>
                  <Link to={`/library/${r.c!.id}`} className="serif text-lg hover:text-bronze">
                    {r.c!.name}
                  </Link>
                  <p className="text-[12.5px] text-ink-3">{r.relation}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <Kicker>Sources</Kicker>
            <ul className="mt-3 space-y-2">
              {srcs.map((s) => (
                <li key={s.id}>
                  <div className="text-[14px]">{s.title}</div>
                  <p className="mt-1 line-clamp-4 text-[12px] leading-relaxed text-ink-3">
                    {s.normalized}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </div>
  )
}

const Apparatus = ({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: ReactNode
}) => (
  <Panel>
    <div className="mb-3 flex items-baseline gap-3">
      <span className="font-mono text-[11px] text-bronze">{n}</span>
      <h2 className="serif text-xl">{title}</h2>
    </div>
    {children}
  </Panel>
)
