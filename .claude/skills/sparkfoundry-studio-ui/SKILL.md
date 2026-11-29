---
name: sparkfoundry-studio-ui
description: Design system and UI architecture skill for Sparkfoundry components (TopBar, LensCombinator, IdeaCard, MutationDrawer, EverydayRescue, ObliqueDeck, SavedVault).
---

# Sparkfoundry Studio UI Skill

Use this skill whenever building or modifying React components under `src/components/` or styling in `src/index.css` and `index.html`.

## Visual Identity & Tokens

- **Typography (2+1 Rule)**:
  - Display / Headings: `Bricolage Grotesque` (`font-display`)
  - Body / Controls: `DM Sans` (`font-sans`)
  - Tabular Indices / Dates / Shortcuts: `JetBrains Mono` (`font-mono`, `tabular-nums`)
- **60-30-10 Palette**:
  - 60% Canvas: `#F8F8F6` (warm alabaster studio paper)
  - 30% Surfaces & Hairlines: `#FFFFFF` / `#FAFAF8` cards with `1px solid #E5E5E0` borders
  - 10% Accent: `#2563EB` (`hover:bg-[#1D4ED8]`) for primary actions and active states; `#111214` for primary ink

## Structural & Anti-Slop Rules

1. **Three-Zone Top Bar (`TopBar.tsx`)**:
   - Zone 1: `Sparkfoundry` single-line wordmark (no adjacent badges, status dots, or subtitles).
   - Zone 2: 4 single-line (`whitespace-nowrap shrink-0`) workspace navigation buttons (`Spark Studio`, `Everyday Rescue`, `Oblique Deck`, `Saved Vault`).
   - Zone 3: 1 primary CTA button (`Roll & Spark`).
2. **Zero-Pill Metadata**:
   - Render card metadata (`arena · scope`, index numbers, dates) as clean unboxed inline text with `·` separators—never rounded pill capsules.
   - Reserve rounded button chips strictly for interactive filter/selector controls (`<button>`).
3. **Clean Index-Card Framing**:
   - Never use `border-l-4` / `border-l-2` thick colored left borders on cards or callouts.
   - Never nest bordered cards inside other bordered cards; use whitespace and `1px` `#ECECE7` horizontal dividers.
   - Never display fabricated numerical scores (e.g., "94/100 Novelty") or status tickers.
4. **Asset Safety**:
   - Generated artwork in `/src/assets/images/` must keep `referrerPolicy="no-referrer"`, descriptive `alt` text, and an `onError` CSS fallback container.
5. **Accessibility & Keyboard Ergonomics**:
   - Maintain `focus-visible` outlines (`#2563EB`), `Escape` to close `MutationDrawer`, and avoid hijacking `Space` when focus is inside `<input>`, `<textarea>`, or `<button>`.
