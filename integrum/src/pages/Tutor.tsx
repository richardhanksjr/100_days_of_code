import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { graspLabel } from '../lib/grasp'
import { listenOnce, speak, speechSupported } from '../lib/speech'
import { formatDue, overallGrasp } from '../lib/srs'
import { selectDue, selectIntegrationPair, useIntegrum } from '../store'
import type { Question, TutorTurn } from '../types'
import { Button, Chip, Kicker, Panel } from '../components/ui'
import { IconMic } from '../components/Mark'
import { MasteryGrid } from '../components/MasteryGrid'

export const TutorPage = () => {
  const { id } = useParams()
  const [params] = useSearchParams()
  const withId = params.get('with')
  const nav = useNavigate()
  const concepts = useIntegrum((s) => s.concepts)
  const startTutor = useIntegrum((s) => s.startTutor)
  const submitAnswer = useIntegrum((s) => s.submitAnswer)
  const nextQuestion = useIntegrum((s) => s.nextQuestion)
  const endTutor = useIntegrum((s) => s.endTutor)
  const session = useIntegrum((s) => s.activeSession)
  const storeQ = useIntegrum((s) => s.activeQuestion)

  const [q, setQ] = useState<Question | null>(null)
  const [answer, setAnswer] = useState('')
  const [choice, setChoice] = useState<string>()
  const [turn, setTurn] = useState<TutorTurn | null>(null)
  const [listening, setListening] = useState(false)
  const [voiceOut, setVoiceOut] = useState(false)

  const due = selectDue(concepts)
  const pair = selectIntegrationPair(concepts)
  const focus = concepts.find((c) => c.id === (q?.conceptId ?? id))

  useEffect(() => {
    if (!id) return
    const ids = [id, withId].filter(Boolean) as string[]
    const question = startTutor(ids)
    setQ(question)
    setTurn(null)
    setAnswer('')
    setChoice(undefined)
    return () => endTutor()
    // start a fresh session when the route target changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, withId])

  useEffect(() => {
    if (voiceOut && q && !turn) speak(q.prompt)
  }, [q, turn, voiceOut])

  const onSubmit = () => {
    if (!q) return
    const t = submitAnswer(answer, choice)
    setTurn(t)
  }

  const onContinue = () => {
    if (!turn || !q) return
    if (turn.grasp < 0.55 && turn.followUp) {
      const follow: Question = {
        ...q,
        id: `${q.id}-f`,
        kind: 'open',
        prompt: turn.followUp,
        hint: 'Do not repeat the last answer. Narrow it.',
        choices: undefined,
      }
      setQ(follow)
    } else {
      const nq = nextQuestion() ?? storeQ
      setQ(nq)
    }
    setTurn(null)
    setAnswer('')
    setChoice(undefined)
  }

  const onListen = async () => {
    if (!speechSupported()) return
    setListening(true)
    const { promise } = listenOnce()
    const text = await promise.catch(() => '')
    setListening(false)
    if (text) setAnswer((a) => (a ? a + ' ' + text : text))
  }

  if (!id) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
        <Kicker>Socratic tutor</Kicker>
        <h1 className="serif mt-2 text-[40px] leading-none">Sit with a concept.</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
          You will be asked — not told. Multiple choice when discrimination is the issue; your
          own words when a definition, a reduction, or an integration is. If you miss, the tutor
          does not dump the answer. It tightens the question.
        </p>

        {pair && (
          <Panel className="mt-8 bg-ink text-paper-raised">
            <Kicker>
              <span className="text-bronze-soft">Suggested pairing</span>
            </Kicker>
            <h2 className="serif mt-2 text-2xl">
              {pair[0].name} × {pair[1].name}
            </h2>
            <Button
              tone="bronze"
              className="mt-4"
              onClick={() => nav(`/tutor/${pair[0].id}?with=${pair[1].id}`)}
            >
              Integrate
            </Button>
          </Panel>
        )}

        <ul className="mt-6 space-y-3">
          {(due.length ? due : concepts.filter((c) => c.formationStatus === 'formed')).map((c) => (
            <li key={c.id}>
              <Panel className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex gap-2">
                    <Chip>{c.domain}</Chip>
                    <Chip tone="due">{formatDue(c.mastery.dueAt)}</Chip>
                  </div>
                  <h2 className="serif mt-1 text-xl">{c.name}</h2>
                </div>
                <Button onClick={() => nav(`/tutor/${c.id}`)}>Begin</Button>
              </Panel>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (!q || !focus) {
    return <div className="px-8 py-16 text-ink-3">Preparing the session…</div>
  }

  const avg =
    session && session.turns.length
      ? session.turns.reduce((s, t) => s + t.grasp, 0) / session.turns.length
      : null

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="flex items-center justify-between">
          <Kicker>
            {q.dimension} · {q.kind === 'mcq' ? 'discriminate' : 'in your words'}
          </Kicker>
          <label className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-3">
            <input
              type="checkbox"
              checked={voiceOut}
              onChange={(e) => setVoiceOut(e.target.checked)}
            />
            Speak questions
          </label>
        </div>

        <h1 className="serif mt-4 text-[34px] leading-[1.15]">{q.prompt}</h1>
        {q.hint && !turn && <p className="mt-3 text-[14px] text-ink-3">{q.hint}</p>}

        {!turn && q.kind === 'mcq' && (
          <ul className="mt-8 space-y-2">
            {q.choices?.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setChoice(c.id)}
                  className={`w-full rounded-sm border px-4 py-3 text-left text-[15px] leading-relaxed ${
                    choice === c.id ? 'border-ink bg-paper-raised' : 'border-rule hover:border-ink-4'
                  }`}
                >
                  <span className="mr-3 font-mono text-[11px] text-ink-3">{c.id}</span>
                  {c.text}
                </button>
              </li>
            ))}
          </ul>
        )}

        {!turn && q.kind === 'open' && (
          <div className="mt-8">
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={7}
              placeholder="Point to the units. Name the genus. Say what is omitted."
              className="w-full rounded-sm border border-rule bg-paper-raised px-4 py-3 text-[15px] leading-relaxed outline-none focus:border-bronze"
            />
            <p id="integrum-live-transcript" className="mt-1 font-mono text-[11px] text-bronze" />
          </div>
        )}

        {turn && (
          <Panel className="mt-8">
            <div className="flex items-baseline justify-between">
              <h2 className="serif text-2xl">{graspLabel(turn.grasp)}</h2>
              <span className="font-mono text-[12px] tabular text-ink-3">
                {Math.round(turn.grasp * 100)}
              </span>
            </div>
            <div className="mt-3 h-1 bg-paper-deep">
              <div
                className="h-full bg-bronze transition-all"
                style={{ width: `${Math.round(turn.grasp * 100)}%` }}
              />
            </div>
            {turn.hits.length > 0 && (
              <p className="mt-4 text-[13.5px] text-pine">
                Held: {turn.hits.slice(0, 3).join(' · ')}
              </p>
            )}
            {turn.missing.length > 0 && (
              <p className="mt-2 text-[13.5px] text-clay">
                Still open: {turn.missing.slice(0, 3).join(' · ')}
              </p>
            )}
            <p className="mt-4 border-t border-rule pt-4 text-[16px] leading-relaxed">
              {turn.followUp}
            </p>
          </Panel>
        )}

        <div className="mt-6 flex items-center gap-2">
          {!turn ? (
            <>
              <Button
                tone="bronze"
                onClick={onSubmit}
                disabled={q.kind === 'mcq' ? !choice : !answer.trim()}
              >
                Answer
              </Button>
              {q.kind === 'open' && (
                <Button tone="paper" onClick={onListen}>
                  <IconMic /> {listening ? 'Listening' : 'Speak'}
                </Button>
              )}
              <Button
                tone="ghost"
                onClick={() => {
                  const nq = nextQuestion() ?? storeQ
                  setQ(nq)
                  setTurn(null)
                  setAnswer('')
                  setChoice(undefined)
                }}
              >
                Skip
              </Button>
            </>
          ) : (
            <>
              <Button tone="bronze" onClick={onContinue}>
                {turn.grasp < 0.55 ? 'Meet the pushback' : 'Next question'}
              </Button>
              <Button
                tone="ghost"
                onClick={() => {
                  endTutor()
                  nav(`/library/${focus.id}`)
                }}
              >
                End session
              </Button>
            </>
          )}
        </div>
      </div>

      <aside className="space-y-4 lg:col-span-4">
        <Panel>
          <Kicker>On the table</Kicker>
          <h2 className="serif mt-2 text-2xl">{focus.name}</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{focus.definition}</p>
          <Link to={`/library/${focus.id}`} className="mt-2 inline-block text-[13px] text-bronze">
            Open dossier →
          </Link>
        </Panel>
        <Panel>
          <Kicker>Session grasp {avg != null ? Math.round(avg * 100) : '—'}</Kicker>
          <div className="mt-3">
            <MasteryGrid concept={focus} />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-ink-3">
            Overall {Math.round(overallGrasp(focus.mastery) * 100)} · stability{' '}
            {focus.mastery.stabilityDays}d
          </p>
        </Panel>
        {session && session.turns.length > 0 && (
          <Panel>
            <Kicker>Turns</Kicker>
            <ol className="mt-2 space-y-2">
              {session.turns.map((t) => (
                <li key={t.id} className="flex justify-between text-[12.5px]">
                  <span className="text-ink-2">{t.question.dimension}</span>
                  <span className="font-mono text-ink-3">{Math.round(t.grasp * 100)}</span>
                </li>
              ))}
            </ol>
          </Panel>
        )}
      </aside>
    </div>
  )
}
