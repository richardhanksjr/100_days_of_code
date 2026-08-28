import type { ReactNode } from 'react'
import { useIntegrum } from '../store'
import { Button, Kicker, Panel } from '../components/ui'

export const PlanPage = () => {
  const reset = useIntegrum((s) => s.resetDemo)
  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      <Kicker>For review</Kicker>
      <h1 className="serif mt-2 text-[40px] leading-[1.05]">Implementation plan</h1>
      <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
        This PR is the desk: interface, domain model, and a working loop with sample knowledge.
        What follows is how to make it a product without abandoning the epistemology.
      </p>

      <ol className="mt-10 space-y-8">
        <Phase n="0" title="Prototype — this branch">
          React + Vite desk. Capture → local formation → dossier → Socratic tutor →
          dimension-aware spacing → landscape. Seeded epistemology and biology clusters so the
          spatial partition is not hypothetical. Persistence in the browser. No backend.
        </Phase>
        <Phase n="1" title="Ingestion & identity">
          FastAPI (Python) behind this UI. Fetch URLs, extract PDFs, transcribe audio (Whisper).
          Store raw + normalized text. Optional Clerk auth when this leaves a single-user desk.
          Postgres for sources, concepts, reviews; pgvector later for “what else is like this.”
        </Phase>
        <Phase n="2" title="Formation engine (structured LLM)">
          A single formation pass with JSON schema, not chat. Required fields: units (≥2), CCD,
          retained characteristic, omitted measurements with ranges, genus, differentia,
          definition, reduction chain, anti-examples, proposed integrations against the existing
          graph. The UI you already have is the human veto. Prompt the model as a clerk of ITOE,
          not as a tutor yet — different job, different temperature.
        </Phase>
        <Phase n="3" title="Socratic tutor">
          Second model role: examiner. It never lectures the definition on a miss; it asks a
          narrower question aimed at the missing expected point. Open answers scored by a rubric
          (key points + contradiction check), not by vibe. Voice in (Web Speech / Whisper) and
          voice out. Multiple-choice reserved for discrimination. Session writes six mastery
          dimensions independently.
        </Phase>
        <Phase n="4" title="Scheduler">
          Keep the dimension-aware interval already in <code className="text-bronze">srs.ts</code>
          ; replace the constants with FSRS-style stability/difficulty once there is real review
          history. Selection policy: (a) due item, (b) if a linked concept is warm, prefer an
          integration prompt, (c) never reuse surface form — the model paraphrases from the
          dossier, (d) elaboration 0→1→2 as grasp rises (original, varied, integrated).
        </Phase>
        <Phase n="5" title="Landscape as index, not poster">
          Positions today are authored. Next: domain along X from clustering on CCD/definition
          embeddings; Y from hierarchy (genus chain) plus a third visual — ring thickness — for
          vertical deepening of the same concept. Clicking a due node starts the paired session
          the scheduler wanted.
        </Phase>
        <Phase n="6" title="What we will not do">
          Gamified XP. Streak guilt. Auto-accepting model definitions. Treating the source
          document as the thing to remember. A chatbot that explains instead of asking. A single
          0–100 “mastery” that hides a hole in reduction or integration.
        </Phase>
      </ol>

      <Panel className="mt-10">
        <h2 className="serif text-2xl">Stack recommendation</h2>
        <ul className="mt-3 space-y-1 text-[14.5px] leading-relaxed text-ink-2">
          <li>This frontend, kept.</li>
          <li>Python 3.12 + FastAPI for ingestion, prompts, and the review scheduler.</li>
          <li>Postgres. Concepts as rows; integrations as edges; reviews as events.</li>
          <li>
            Structured outputs from Claude or GPT for formation; a cheaper model for paraphrase
            of review prompts.
          </li>
          <li>Local-first remains valid: SQLite + a local model is a later mode, not a rewrite.</li>
        </ul>
      </Panel>

      <Panel className="mt-4">
        <h2 className="serif text-2xl">Open questions for you</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[14.5px] leading-relaxed text-ink-2">
          <li>Single-user desk first, or accounts from day one?</li>
          <li>Which model provider do you want the clerk to speak? (Anthropic / OpenAI / local)</li>
          <li>
            Are there domains you want seeded besides the method itself — e.g. your current
            reading?
          </li>
          <li>Voice as a first-class input on day one, or text first and voice immediately after?</li>
        </ol>
        <p className="mt-4 text-[13.5px] text-ink-3">
          Reset the demo data if you have been forming and want the seed landscape back.
        </p>
        <Button tone="paper" className="mt-3" onClick={reset}>
          Reset demo knowledge
        </Button>
      </Panel>
    </div>
  )
}

const Phase = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <li className="grid grid-cols-[48px_1fr] gap-4">
    <div className="font-mono text-[12px] text-bronze">{n.padStart(2, '0')}</div>
    <div>
      <h2 className="serif text-2xl">{title}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{children}</p>
    </div>
  </li>
)
