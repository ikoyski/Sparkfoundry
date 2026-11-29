# Setup Guide — Sparkfoundry

Follow these steps to run Sparkfoundry locally, verify TypeScript types, and build for production.

## 1. Prerequisites

- **Node.js**: Version `22.14.0` or newer (required for native TypeScript stripping on `npm start` and `@types/node` compatibility).
- **npm** (or `bun`): Package manager for installing dependencies.
- **Gemini API Key**: Required by the server-side routes in `server.ts` to generate and mutate ideas using `gemini-4-hydrogen`.

Check your Node version:

```bash
node -v
```

## 2. Install Dependencies

From the repository root:

```bash
npm install
```

This installs Express, Vite 8, React 19, Tailwind CSS v4, `@google/genai` (`^3.6.1`), `tsx`, and TypeScript.

## 3. Configure Environment Variables

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY="your_gemini_api_key_here"
APP_URL="http://localhost:3000"
```

> **Note for AI Studio**: When running inside Google AI Studio, `GEMINI_API_KEY` and `APP_URL` are injected automatically via **Settings > Secrets**—you do not need to hardcode secrets or expose keys in client-side code.

## 4. Run in Development Mode

Start the Express + Vite middleware server:

```bash
npm run dev
```

This runs `tsx server.ts`, serving both the API endpoints (`/api/ideas/spark` and `/api/ideas/mutate`) and the Vite React frontend on **`http://localhost:3000`**.

## 5. Typecheck & Production Build

Verify TypeScript types:

```bash
npm run lint
```

Build the production client bundle into `dist/`:

```bash
npm run build
```

Run the production server (requires `NODE_ENV=production` so `server.ts` serves `dist/` instead of mounting Vite dev middleware):

```bash
NODE_ENV=production npm start
```

> Note: `npm run build` compiles the client assets into `dist/`, and `vite.config.ts` automatically copies `src/assets/` into `dist/src/assets/` so static studio artwork resolves in production.

## 6. API Endpoints

- `POST /api/ideas/spark` — Collides lens inputs (`arena`, `scope`, `medium`, `tension`, `constraint`, optional `seed`) or everyday observations (`observationPrompt`, `observationAnswer`) into 3 structured `IdeaSpark` objects.
- `POST /api/ideas/mutate` — Takes an existing idea and applies a mutation (`smaller`, `invert`, `weirder`, `stress_test`, `action_plan`, or `custom`) returning a `MutatedResult` with concrete next steps.

## 7. Troubleshooting

### "GEMINI_API_KEY is not configured" or 403 Permission Denied
- Ensure `.env` exists in the project root with a valid `GEMINI_API_KEY`, or configure it in **Settings > Secrets** if running in AI Studio.
- Restart the server after updating `.env`.

### Transient 503 / High Demand Errors
- `server.ts` includes a `withRetry` helper with exponential backoff (up to 2 automatic retries) for transient `503` / `UNAVAILABLE` responses. If demand spikes persist, wait a few seconds and click **Generate 3 Ideas** again.

### Port 3000 Already in Use
- Stop any conflicting process on port `3000`, or start the server with a custom `PORT`:
  ```bash
  PORT=3001 npm run dev
  ```

### Saved Ideas Missing After Clearing Browser Storage
- Saved sparks and scratchpad notes are persisted locally in browser `localStorage` under the key `sparkfoundry_saved_ideas_v1`. Use the **Export Markdown** button in **Saved Vault** to back up your ideas as `sparkfoundry-ideas.md`.
