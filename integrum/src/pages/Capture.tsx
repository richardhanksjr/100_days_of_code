import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SAMPLE_INTAKES } from '../lib/formation'
import { listenOnce, speechSupported } from '../lib/speech'
import { useIntegrum } from '../store'
import type { PipelineStage, SourceKind } from '../types'
import { Button, Chip, Kicker, Panel } from '../components/ui'
import { IconMic } from '../components/Mark'

const STAGES: { key: PipelineStage; label: string; detail: string }[] = [
  { key: 'normalizing', label: 'Normalize', detail: 'One text. No slides, no chatter — the concretes.' },
  { key: 'isolating', label: 'Isolate units', detail: 'Two or more particulars of the same kind.' },
  { key: 'omitting', label: 'Omit measurements', detail: 'What varies, what must remain.' },
  { key: 'defining', label: 'Define', detail: 'Genus, differentia, a contextual sentence.' },
  { key: 'integrating', label: 'Integrate', detail: 'Place it on the landscape you already hold.' },
]

export const CapturePage = () => {
  const ingest = useIntegrum((s) => s.ingest)
  const pipeline = useIntegrum((s) => s.pipeline)
  const note = useIntegrum((s) => s.pipelineNote)
  const nav = useNavigate()
  const [kind, setKind] = useState<SourceKind>('note')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [listening, setListening] = useState(false)
  const busy = pipeline !== 'idle' && pipeline !== 'ready'

  useEffect(() => {
    useIntegrum.setState({ pipeline: 'idle', pipelineNote: '' })
  }, [])

  const submit = async () => {
    if (!body.trim()) return
    const ids = await ingest(kind, body, title)
    nav(ids[0] ? `/form/${ids[0]}` : '/library')
  }

  const fillSample = (id: string) => {
    const s = SAMPLE_INTAKES.find((x) => x.id === id)
    if (!s) return
    setKind(s.kind)
    setTitle(s.title)
    setBody(s.body)
  }

  const toggleListen = async () => {
    if (listening) return
    if (!speechSupported()) {
      setBody((b) => b || 'Speech recognition is not available here. Type the source instead.')
      return
    }
    setListening(true)
    const { promise } = listenOnce()
    const text = await promise.catch(() => '')
    setListening(false)
    if (text) {
      setKind('voice')
      setBody((b) => (b ? b + '\n\n' + text : text))
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-10">
      <Kicker>Intake</Kicker>
      <h1 className="serif mt-2 text-[40px] leading-none">Bring something into view.</h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-2">
        A link, a lecture, a paragraph, a thing you just saw. First we make it a text of
        concretes. Then we form concepts — we do not file the article as if the article were
        knowledge.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-3 flex gap-2">
            {(['note', 'url', 'upload', 'voice'] as SourceKind[]).map((k) => (
              <button
                key={k}
                onClick={() => setKind(k)}
                className={`rounded-sm px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${
                  kind === k ? 'bg-ink text-paper-raised' : 'bg-paper-sunken text-ink-2'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          <Panel className="p-0">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title — what did you meet?"
              className="w-full border-b border-rule bg-transparent px-5 py-3 serif text-xl outline-none placeholder:text-ink-4"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={
                kind === 'url'
                  ? 'Paste a URL and any notes from the page…'
                  : kind === 'upload'
                    ? 'Paste the extracted text of a PDF, transcript, or notes…'
                    : 'Write, paste, or speak what you encountered.'
              }
              rows={14}
              className="w-full resize-none bg-transparent px-5 py-4 text-[14.5px] leading-relaxed outline-none placeholder:text-ink-4"
            />
            <p id="integrum-live-transcript" className="px-5 pb-2 font-mono text-[11px] text-bronze" />
          </Panel>

          <div className="mt-4 flex items-center gap-2">
            <Button tone="bronze" onClick={submit} disabled={busy || !body.trim()}>
              {busy ? 'Forming…' : 'Normalize & form'}
            </Button>
            <Button tone="paper" onClick={toggleListen} disabled={busy}>
              <IconMic /> {listening ? 'Listening' : 'Speak it'}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <Panel>
            <Kicker>The pass</Kicker>
            <ol className="mt-4 space-y-3">
              {STAGES.map((s, i) => {
                const active = pipeline === s.key
                const done =
                  STAGES.findIndex((x) => x.key === pipeline) > i || pipeline === 'ready'
                return (
                  <li key={s.key} className="flex gap-3">
                    <span
                      className={`mt-0.5 font-mono text-[11px] ${
                        active ? 'text-bronze' : done ? 'text-pine' : 'text-ink-4'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className={`block text-[14px] ${active ? 'text-bronze' : ''}`}>
                        {s.label}
                      </span>
                      <span className="block text-[12.5px] text-ink-3">{s.detail}</span>
                    </span>
                  </li>
                )
              })}
            </ol>
            {note && <p className="mt-4 border-t border-rule pt-3 text-[13px] text-ink-2">{note}</p>}
          </Panel>

          <Panel>
            <Kicker>Try a source</Kicker>
            <p className="mt-2 text-[13px] text-ink-2">
              This prototype forms locally. Samples give you a full walkthrough without an API
              key.
            </p>
            <ul className="mt-3 space-y-2">
              {SAMPLE_INTAKES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => fillSample(s.id)}
                    className="w-full rounded-sm border border-rule px-3 py-2 text-left hover:bg-paper-sunken"
                  >
                    <span className="flex items-center justify-between">
                      <span className="text-[14px]">{s.label}</span>
                      <Chip>{s.kind}</Chip>
                    </span>
                    <span className="mt-0.5 block text-[12px] text-ink-3">{s.blurb}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  )
}
