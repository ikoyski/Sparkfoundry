---
name: sparkfoundry-gemini-ideation
description: Guidelines for maintaining and extending Sparkfoundry's server-side Gemini 4 Hydrogen API routes (/api/ideas/spark and /api/ideas/mutate) in server.ts using @google/genai structured JSON schemas.
---

# Sparkfoundry Gemini Ideation Skill

Use this skill whenever adding, modifying, or debugging AI idea generation, remixing, or server endpoints in `server.ts`.

## Core Architecture

All `@google/genai` calls live strictly in `server.ts` and communicate with the React client via JSON `POST` routes. Never expose `GEMINI_API_KEY` or import `@google/genai` inside `src/`.

### Client Initialization

```ts
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});
```

## Active Model & Parameter Rules

- **Model**: Use `"gemini-4-hydrogen"` for fast, structured creative ideation and remixing.
- **Prohibited Models**: Never downgrade to `gemini-1.5-*`, `gemini-2.0-*`, or `gemini-pro`.
- **Prohibited Config Keys**: Do not pass `temperature`, `topP`, `topK`, `candidateCount`, or `thinkingBudget` to Gemini 4 models. Control output diversity and tone via `systemInstruction` and `responseSchema`.
- **Response Extraction**: Read `response.text` as a property (never `response.text()`).

## Structured Output Contracts

### 1. `POST /api/ideas/spark`
Accepts either:
- **Lens Combinator mode**: `{ arena, scope, medium, tension, constraint, seed }`
- **Everyday Rescue mode**: `{ arena, scope, observationPrompt, observationAnswer }`

Returns `{ ideas: IdeaSpark[] }` (3 items) enforced by `responseSchema` with `Type.ARRAY` of `Type.OBJECT`:
- `title` (`Type.STRING`): 3–7 word memorable title
- `arena` (`Type.STRING`)
- `scope` (`Type.STRING`)
- `hook` (`Type.STRING`): 1 crisp sentence
- `insight` (`Type.STRING`): subtle human truth
- `firstStep` (`Type.STRING`): concrete 15-minute zero-budget action
- `wilderTwist` (`Type.STRING`): 10x variation

### 2. `POST /api/ideas/mutate`
Accepts `{ idea, mutation, customAngle }` where `mutation` is one of `"smaller" | "invert" | "weirder" | "stress_test" | "action_plan" | "custom"`.
Returns `{ result: MutatedResult }` with `mutationLabel`, `title`, `hook`, `insight`, `firstStep`, `nextSteps` (`Type.ARRAY` of `Type.STRING`), and `critiqueOrTwist`.

## Resilience & Error Handling

- Wrap all `ai.models.generateContent` calls with `withRetry(...)` to absorb transient `503` / `UNAVAILABLE` spikes.
- Parse nested JSON error payloads inside `formatGeminiError` and return clear user-facing HTTP responses (`400`, `403`, `429`, `503`, `500`).
- Never return fake/hardcoded placeholder ideas when the API fails.
