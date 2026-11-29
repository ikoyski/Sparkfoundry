# Sparkfoundry

An anti-blank-page creative workbench built for days when you have zero ideas. Instead of confronting you with an empty prompt box, Sparkfoundry turns creative friction, everyday observations, and playful constraints into concrete, actionable concepts.

## What It Does

- **Spark Studio (Lens Combinator)**: Collide three independent reels—**Format / Medium**, **Human Tension**, and **Creative Constraint**—with optional seed words, arena selection, and scope sizing. Lock any reel you like, spin individual reels, or press `Space` to roll unlocked angles before generating 3 distinct ideas.
- **Everyday Rescue**: Answer one low-pressure question about ordinary life (a minor annoyance, an object within arm's reach, a strange social habit, or five minutes of boredom) or tap a quick starter phrase to turn mundane reality into 3 concrete concepts.
- **Oblique Deck**: Draw from 12 creative circuit-breaker cards. Load any card's constraint directly into the Spark Studio's third reel and lock it in place.
- **Mutation Lab**: Open any generated or saved idea in a slide-over workbench to reshape it on demand—shrink it to weekend scope, flip it upside down, make it 10x weirder, stress-test its hook, generate a 3-step first-hour plan, or apply a custom remix direction.
- **Saved Vault**: Save favorite sparks and remixes locally in your browser (`localStorage`), filter by arena, search across titles and notes, jot down scratchpad thoughts, and export your collection as Markdown (`sparkfoundry-ideas.md`).

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Backend**: Express (`server.ts`) hosting Vite dev middleware in development and `dist/` static assets in production
- **AI Engine**: `@google/genai` (`^3.6.1`) running `gemini-4-hydrogen` strictly server-side with structured JSON `responseSchema` outputs and retry/backoff handling

## Project Structure

```text
.
├── .claude/
│   └── skills/                         # Project-specific AI agent skills
│       ├── sparkfoundry-combinator-decks/SKILL.md
│       ├── sparkfoundry-gemini-ideation/SKILL.md
│       └── sparkfoundry-studio-ui/SKILL.md
├── CLAUDE.md                           # AI assistant & repository engineering guide
├── README.md                           # Project overview
├── SETUP.md                            # Step-by-step installation & setup guide
├── index.html                          # Entry HTML & Google Fonts (Bricolage Grotesque, DM Sans, JetBrains Mono)
├── metadata.json                       # Applet metadata & capabilities
├── package.json                        # Scripts and dependencies
├── server.ts                           # Express server, Gemini API routes, and Vite middleware
├── vite.config.ts                      # Vite + Tailwind v4 + asset copy configuration
└── src/
    ├── App.tsx                         # Main application shell and workspace state
    ├── index.css                       # Tailwind v4 import and typography theme tokens
    ├── main.tsx                        # React root mount
    ├── assets/images/                  # Generated studio artwork
    ├── components/
    │   ├── EverydayRescue.tsx          # Observation-based ideation workflow
    │   ├── IdeaCard.tsx                # Index-card idea presentation & actions
    │   ├── LensCombinator.tsx          # 3-reel lockable combinator engine
    │   ├── MutationDrawer.tsx          # Slide-over idea remixing workbench
    │   ├── ObliqueDeck.tsx             # 12-card creative unblocker deck
    │   ├── SavedVault.tsx              # LocalStorage vault with notes & Markdown export
    │   └── TopBar.tsx                  # 3-zone navigation header
    ├── data/
    │   └── combinator.ts               # Curated lenses, starter sparks, oblique cards, observation prompts
    └── types/
        └── idea.ts                     # Shared TypeScript domain interfaces
```

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
3. Start the full-stack development server on port `3000`:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

For full prerequisites, production deployment steps, and troubleshooting, see [SETUP.md](./SETUP.md).
