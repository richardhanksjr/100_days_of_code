# Integrum

A desk for forming concepts — not for memorizing notes.

Integrum applies Objectivist epistemology (units, measurement omission, genus and differentia, reduction, integration) to everyday learning. You bring in a source; the desk helps you form the concepts; a Socratic tutor checks whether you actually hold them; spaced review returns them in varied and integrated form.

This branch is a **reviewable prototype**: a full interface, a working loop, and an implementation plan. The formation clerk and grasp scorer run locally so you can judge the product without an API key.

## Run

```bash
cd integrum
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

## Walk this first

1. **Now** — today’s due concepts and a suggested integration pair.
2. **Capture** — paste a sample source (or your own text) and watch the formation pass.
3. **Formation workshop** — units → CCD → omission → definition → reduction → integration. Edit the draft; don’t rubber-stamp it.
4. **Dossier** — the formed concept as a filing card.
5. **Tutor** — answer in your own words. A miss gets pushback, not a lecture.
6. **Landscape** — vertical abstraction, horizontal kinship. Due nodes pulse.
7. **Method** and **Plan** — the epistemology and the build-out.

## Stack (prototype)

Vite, React, TypeScript, Tailwind, Zustand (persisted in the browser). See `IMPLEMENTATION.md` and the in-app **Plan** page for the path to a real engine.
