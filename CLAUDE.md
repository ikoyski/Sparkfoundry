# CLAUDE.md

This file provides guidance to AI coding assistants working in the **Sparkfoundry** repository.

## Project Overview

Sparkfoundry is a full-stack React + Express creative ideation workbench designed for users starting with zero ideas. It pairs tactile client-side combinator decks, oblique prompts, and local vault persistence with server-side Gemini 4 Hydrogen structured generation.

## Common Commands

```bash
npm run dev      # Start Express + Vite dev server on port 3000 (tsx server.ts)
npm run lint     # Run TypeScript typecheck (tsc --noEmit)
npm run build    # Build production client bundle to dist/
NODE_ENV=production npm start  # Serve production build via node server.ts
```

## Architecture & Key Files

- **Server (`server.ts`)**:
  - Express application listening on `PORT` (default `3000`, host `0.0.0.0`).
  - Mounts `vite.middlewares` in development (`NODE_ENV !== "production"`) and serves `dist/` in production.
  - Exposes `POST /api/ideas/spark` and `POST /api/ideas/mutate` powered by `@google/genai` (`gemini-4-hydrogen`).
  - Wraps Gemini calls in `withRetry` for transient `503` resilience and translates upstream errors cleanly via `formatGeminiError`.
- **Frontend (`src/`)**:
  - `src/App.tsx`: Top-level state for active section (`studio` | `rescue` | `oblique` | `vault`), combinator reels, `Space` key shortcut to roll unlocked reels, API requests, and `localStorage` persistence (`sparkfoundry_saved_ideas_v1`).
  - `src/data/combinator.ts`: Curated banks (`ARENAS`, `SCOPES`, `MEDIUM_LENSES`, `TENSION_LENSES`, `CONSTRAINT_LENSES`, `STARTER_SPARKS`, `OBLIQUE_DECK`, `OBSERVATION_PROMPTS`).
  - `src/types/idea.ts`: Canonical TypeScript interfaces shared across components.
  - `src/components/`: `TopBar`, `LensCombinator`, `IdeaCard`, `MutationDrawer`, `EverydayRescue`, `ObliqueDeck`, `SavedVault`.

## Mandatory Engineering Conventions

1. **Server-Side Gemini Only**:
   - Never import `@google/genai` or access `GEMINI_API_KEY` in `src/` client files.
   - Always use `model: "gemini-4-hydrogen"` (or approved Gemini 4 aliases) with `httpOptions.headers["User-Agent"] = "aistudio-build"`.
   - Do not pass deprecated sampling parameters (`temperature`, `topP`, `topK`, `candidateCount`) or `thinkingBudget` to Gemini 4 models.
   - Use `Type` from `@google/genai` for `responseSchema` (never `SchemaType`).
   - Never mask API errors with fake/hardcoded fallback outputs; return explicit HTTP status codes and readable error messages.
2. **UI & Design Integrity**:
   - Follow the 2+1 typography tokens defined in `index.html` and `src/index.css`: `Bricolage Grotesque` (display), `DM Sans` (body/UI), `JetBrains Mono` (tabular numerals).
   - Palette: alabaster canvas `#F8F8F6`, white cards `#FFFFFF`, hairline borders `#E5E5E0`, ink `#111214`, cobalt accent `#2563EB`.
   - Zero-pill metadata rule: render static metadata (arenas, scopes, counts, dates) as unboxed text separated by `·`, never pill badges.
   - Avoid `border-l-4` accent bars, decorative pulsing dots, fake numerical "innovation scores", and nested cards inside cards.
   - Maintain the 3-zone `TopBar` contract (`Sparkfoundry` wordmark — 4 single-line nav buttons — 1 primary CTA `Roll & Spark`).
3. **Project AI Skills**:
   - Consult `.claude/skills/` before modifying Gemini routes, combinator decks, or UI components:
     - `.claude/skills/sparkfoundry-gemini-ideation/SKILL.md`
     - `.claude/skills/sparkfoundry-combinator-decks/SKILL.md`
     - `.claude/skills/sparkfoundry-studio-ui/SKILL.md`
