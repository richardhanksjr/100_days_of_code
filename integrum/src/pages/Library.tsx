import { Link } from 'react-router-dom'
import { useIntegrum } from '../store'
import { formatDue, overallGrasp } from '../lib/srs'
import { Chip, Kicker, Panel } from '../components/ui'

export const LibraryPage = () => {
  const concepts = useIntegrum((s) => s.concepts)
  const domains = [...new Set(concepts.map((c) => c.domain))]

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-10">
      <Kicker>Library</Kicker>
      <h1 className="serif mt-2 text-[40px] leading-none">Concepts you are holding.</h1>
      <p className="mt-3 max-w-xl text-[15px] text-ink-2">
        Each dossier is a formed (or forming) concept: units, omission, definition, and how it
        sits among the rest.
      </p>

      <div className="mt-8 space-y-8">
        {domains.map((d) => (
          <section key={d}>
            <Kicker>{d}</Kicker>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {concepts
                .filter((c) => c.domain === d)
                .map((c) => (
                  <Link key={c.id} to={`/library/${c.id}`}>
                    <Panel className="h-full transition hover:border-ink-4">
                      <div className="flex items-center justify-between gap-2">
                        <Chip tone={c.formationStatus === 'formed' ? 'held' : 'form'}>
                          {c.formationStatus}
                        </Chip>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                          {formatDue(c.mastery.dueAt)}
                        </span>
                      </div>
                      <h2 className="serif mt-3 text-2xl">{c.name}</h2>
                      <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink-2">
                        {c.definition}
                      </p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-ink-3">
                        Grasp {Math.round(overallGrasp(c.mastery) * 100)} · {c.units.length} units
                      </p>
                    </Panel>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
