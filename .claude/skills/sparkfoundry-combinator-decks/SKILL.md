---
name: sparkfoundry-combinator-decks
description: Guidelines for curating, extending, and validating Sparkfoundry's creative lenses, starter sparks, oblique cards, and observation prompts in src/data/combinator.ts and src/types/idea.ts.
---

# Sparkfoundry Combinator Decks Skill

Use this skill when adding new Arenas, Scopes, Combinator Reels (`MEDIUM_LENSES`, `TENSION_LENSES`, `CONSTRAINT_LENSES`), `OBLIQUE_DECK` cards, `OBSERVATION_PROMPTS`, or `STARTER_SPARKS`.

## Files Involved

- `src/types/idea.ts` — TypeScript union types (`ArenaId`, `ScopeId`) and interfaces (`LensDeckItem`, `IdeaSpark`, `ObliquePrompt`, `ObservationPrompt`).
- `src/data/combinator.ts` — Curated content banks consumed by `App.tsx`, `LensCombinator.tsx`, `EverydayRescue.tsx`, and `ObliqueDeck.tsx`.

## Curation Standards (Anti-Cliché Rules)

1. **Specificity Over Generic Tropes**:
   - Avoid vague startup clichés ("AI productivity platform", "social network for X", "gamified habit tracker").
   - Prefer tactile, human-scale formats (`"Interactive printable zine"`, `"3-minute audio dispatch"`, `"2-player tabletop micro-game"`).
2. **Real Human Tensions**:
   - Focus on concrete emotional or everyday moments (`"People who abandon hobbies on Day 4"`, `"Turning waiting time into curiosity"`).
3. **Generative Constraints**:
   - Constraints must force creative decisions (`"No numbers, scores, or streaks allowed"`, `"Everything disappears after 24 hours"`).
4. **Actionable 15-Minute First Steps**:
   - Every item in `STARTER_SPARKS` must include a `firstStep` achievable immediately with zero budget.

## Checklist When Adding Items

- Ensure every `LensDeckItem` has a unique `id` (`m*`, `t*`, `c*`), concise `label` (under 8 words), and 1-sentence `detail`.
- Ensure every `ObliquePrompt` has a unique numeric `id`, sharp `prompt`, concise `hint`, and a `constraintText` phrased so it reads naturally inside Reel 03 (`Creative Constraint`) when clicked via **Use as Constraint in Studio**.
- If adding a new `ArenaId` or `ScopeId`, update both `src/types/idea.ts` and the `ARENAS` / `SCOPES` arrays in `src/data/combinator.ts`.
- Run `npm run lint` (`tsc --noEmit`) after modifying types or data banks.
