# Integrum — implementation plan

This document is the review surface for the product: what the desk is, what this prototype already does, and how to grow it without turning concept-formation into flashcards.

The same plan is in the app at **Plan**. The epistemology is at **Method**.

## What we are building

A learner meets sources all day — articles, talks, remarks, papers. The goal is not to remember the source. The goal is to **form concepts**: isolate units, omit measurements, define by genus and differentia, reduce to the perceptual, and integrate with what is already held. A large language model is a clerk (formation) and an examiner (Socratic tutor). The learner remains the one who forms.

Spaced repetition is not “show the same card.” It is:

- **Varied restatement** of the same concept (never identical surface form).
- **Vertical deepening** — a firmer, more essential grasp of that same kind over time.
- **Horizontal integration** — when a new concept arrives or an old one comes due, it is held against its neighbors.

The landscape is that partition made visible: up is abstraction (and depth of grasp); across is kinship.

## This prototype (phase 0)

A Vite + React desk you can click through:

| Surface | Job |
|---|---|
| Now | Due work, forming work, suggested pairing |
| Capture | Note / URL / paste / voice → staged normalize → form |
| Formation workshop | Seven-step apparatus the user must walk and may edit |
| Dossier | Units, CCD, omission, definition, reduction, anti-examples, mastery |
| Tutor | MCQ for discrimination; open (text or voice) otherwise; pushback on a miss |
| Landscape | Spatial index the scheduler will later read |
| Method / Plan | The argument, and this plan |

Domain model lives in `src/types.ts`. Scheduler in `src/lib/srs.ts` (six independent grasp dimensions; weak dimension pulls the next review forward; integration raises elaboration). Local formation in `src/lib/formation.ts`. Question bank generated from the dossier in `src/lib/questions.ts`.

Seeded knowledge: an epistemology cluster (concept, unit, measurement omission, definition) and a biology cluster (metabolism, photosynthesis, chlorophyll, cellular respiration) so integration is not hypothetical.

Limits of the prototype, on purpose:

- No backend. Persistence is `localStorage`.
- “LLM” is a deterministic clerk plus a keyword grasp scorer.
- Landscape positions are authored, not clustered.
- URL/PDF fetch is paste-the-text (the pass is real; the fetch is not).

## Phase 1 — Ingestion and identity

Python 3.12 + **FastAPI** behind this UI (this repo is already a Python house).

- Fetch URL → readability / main-text extract.
- PDF / EPUB → text.
- Audio / video → Whisper transcript.
- Always store **raw** and **normalized** text as separate artifacts.
- Postgres: `sources`, `concepts`, `units`, `omitted_measurements`, `integrations`, `reviews`.
- Auth optional at first (single-user desk). Clerk when it leaves the laptop.

## Phase 2 — Formation engine

A structured-output pass, not a chat:

Required JSON: ≥2 units, CCD, retained characteristic, omitted measurements with ranges, genus, differentia, definition, reduction chain, anti-examples, proposed integrations against the existing graph.

Prompt the model as a **clerk of ITOE**. Low temperature. The formation workshop already on this desk is the human veto — never auto-accept.

Integrations are edges, not tags. When a new concept is proposed, retrieve neighbors by embedding of CCD + definition (pgvector) and by shared genus, then ask the model only: *what is the relation, if any?*

## Phase 3 — Socratic tutor

Second model role: **examiner**. System rules:

1. Never state the definition on a miss.
2. Ask a narrower question aimed at the missing expected point.
3. Open answers scored against a rubric (key points + contradiction with the dossier), not “sounds smart.”
4. MCQ only for discrimination (unit vs anti-example).
5. Voice in (Whisper or Web Speech) and voice out are first-class, not a gimmick.

Each turn writes one of six mastery dimensions. A session can include a paired concept when the scheduler requested integration.

## Phase 4 — Scheduler

Keep the shape in `srs.ts`. Replace constants with FSRS-style stability/difficulty once there is history.

Selection policy:

1. Due item whose weakest dimension is most overdue.
2. If a linked concept is warm (due within a small window, or recently reviewed), prefer an **integration** prompt.
3. Never reuse surface form — paraphrase from the dossier.
4. Elaboration 0 → 1 → 2 as grasp rises: original, varied, integrated.

## Phase 5 — Landscape as index

Today: authored `position`. Next:

- **X** from clustering on CCD/definition embeddings (horizontal kinship).
- **Y** from the genus chain (abstraction).
- **Ring** from elaboration / overall grasp (vertical deepening of the *same* concept).

A due node starts the session the scheduler already chose, including any pair.

## What we will not do

- Gamified XP, streaks-as-guilt.
- Auto-accepting model definitions.
- Treating the source document as the thing to remember.
- A chatbot that explains instead of asking.
- A single 0–100 “mastery” that hides a hole in reduction or integration.

## Stack

- This frontend, kept.
- FastAPI for ingestion, prompts, scheduler.
- Postgres; concepts as rows; integrations as edges; reviews as events.
- Structured outputs from Claude or GPT for formation; a cheaper model for review paraphrase.
- Local-first (SQLite + local model) is a mode later, not a rewrite.

## Open questions

1. Single-user desk first, or accounts from day one?
2. Which model provider for the clerk?
3. Any domain to seed besides the method itself (current reading)?
4. Voice as day-one input, or text first?
