import { Link } from 'react-router-dom'
import {
  selectDue,
  selectForming,
  selectIntegrationPair,
  useIntegrum,
  weakestOpenDimension,
} from '../store'
import { formatDue, overallGrasp } from '../lib/srs'
import { Button, Chip, Kicker, Panel } from '../components/ui'
import { IconArrow } from '../components/Mark'

export const NowPage = () => {
  const concepts = useIntegrum((s) => s.concepts)
  const sources = useIntegrum((s) => s.sources)
  const due = selectDue(concepts)
  const forming = selectForming(concepts)
  const pair = selectIntegrationPair(concepts)
  const formed = concepts.filter((c) => c.formationStatus === 'formed').length

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-10">
      <header className="flex flex-col gap-4 border-b border-rule pb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <Kicker>Studio · today</Kicker>
          <h1 className="serif mt-2 max-w-xl text-[32px] font-normal leading-[1.05] tracking-tight md:text-[40px]">
            Do not memorize it.
            <span className="italic text-ink-2"> Form it.</span>
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-2">
            {formed} concepts held · {due.length} due for review · {forming.length} still being
            formed. Understanding is a file system, not a pile of notes.
          </p>
        </div>
        <Link to="/capture">
          <Button tone="bronze">
            Capture a source <IconArrow />
          </Button>
        </Link>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-4 lg:col-span-7">
          <Kicker>Due now</Kicker>
          {due.length === 0 && (
            <Panel>
              <p className="text-ink-2">Nothing is due. Capture something you met today.</p>
            </Panel>
          )}
          {due.map((c) => (
            <Panel key={c.id} className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Chip tone="due">{formatDue(c.mastery.dueAt)}</Chip>
                  <Chip>{c.domain}</Chip>
                </div>
                <h2 className="serif mt-2 text-2xl">{c.name}</h2>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{c.definition}</p>
                <p className="mt-2 font-mono text-[11px] text-ink-3">
                  Weakest: {weakestOpenDimension(c)} · grasp {Math.round(overallGrasp(c.mastery) * 100)}
                </p>
              </div>
              <Link to={`/tutor/${c.id}`} className="shrink-0">
                <Button>Sit with it</Button>
              </Link>
            </Panel>
          ))}

          {forming.length > 0 && (
            <>
              <Kicker>Still forming</Kicker>
              {forming.map((c) => (
                <Panel key={c.id} className="flex items-center justify-between gap-4">
                  <div>
                    <Chip tone="form">Step {c.formationStep + 1} of 7</Chip>
                    <h2 className="serif mt-2 text-xl">{c.name}</h2>
                    <p className="mt-1 text-[13px] text-ink-2">
                      Units isolated. Definition not yet accepted.
                    </p>
                  </div>
                  <Link to={`/form/${c.id}`}>
                    <Button tone="paper">Continue formation</Button>
                  </Link>
                </Panel>
              ))}
            </>
          )}
        </section>

        <aside className="flex flex-col gap-4 lg:col-span-5">
          {pair && (
            <Panel className="bg-ink text-paper-raised">
              <Kicker>
                <span className="text-bronze-soft">Horizontal integration</span>
              </Kicker>
              <h2 className="serif mt-3 text-[26px] leading-tight">
                {pair[0].name}
                <span className="text-bronze-soft"> × </span>
                {pair[1].name}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-paper-deep">
                Both are in view. Ask what is the same, and what is not — before they drift into
                separate drawers.
              </p>
              <Link to={`/tutor/${pair[0].id}?with=${pair[1].id}`} className="mt-5 inline-block">
                <Button tone="bronze">Integrate them</Button>
              </Link>
            </Panel>
          )}

          <Panel>
            <Kicker>Recent sources</Kicker>
            <ul className="mt-3 divide-y divide-rule">
              {sources.slice(0, 4).map((s) => (
                <li key={s.id} className="py-2.5">
                  <div className="text-[14px]">{s.title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                    {s.kind} · {s.normalized.split(' ').length} words
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <Kicker>How this desk works</Kicker>
            <ol className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-2">
              <li>1. Bring in a link, a file, a note, or speech.</li>
              <li>2. Normalize it to concretes — a single text of what was there.</li>
              <li>3. Form concepts: units, CCD, omission, genus, differentia.</li>
              <li>4. Sit with a Socratic tutor until the concept is held.</li>
              <li>5. Return later, varied and integrated — not the same card twice.</li>
            </ol>
            <Link to="/method" className="mt-3 inline-block text-[13px] text-bronze">
              Read the method →
            </Link>
          </Panel>
        </aside>
      </div>
    </div>
  )
}
