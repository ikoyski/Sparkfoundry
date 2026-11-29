import { Lock, RefreshCw, Shuffle, Sparkles, Unlock } from "lucide-react";
import { ARENAS, SCOPES } from "../data/combinator";
import { ArenaId, LensDeckItem, ScopeId } from "../types/idea";

interface LensCombinatorProps {
  arena: ArenaId;
  onChangeArena: (arena: ArenaId) => void;
  scope: ScopeId;
  onChangeScope: (scope: ScopeId) => void;
  medium: LensDeckItem;
  tension: LensDeckItem;
  constraint: LensDeckItem;
  locked: { medium: boolean; tension: boolean; constraint: boolean };
  onToggleLock: (slot: "medium" | "tension" | "constraint") => void;
  onSpinSlot: (slot: "medium" | "tension" | "constraint") => void;
  onRollUnlocked: () => void;
  seed: string;
  onChangeSeed: (seed: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  customConstraintNote?: string | null;
  onClearCustomConstraint?: () => void;
}

export function LensCombinator({
  arena,
  onChangeArena,
  scope,
  onChangeScope,
  medium,
  tension,
  constraint,
  locked,
  onToggleLock,
  onSpinSlot,
  onRollUnlocked,
  seed,
  onChangeSeed,
  onGenerate,
  isGenerating,
  customConstraintNote,
  onClearCustomConstraint,
}: LensCombinatorProps) {
  const slots: {
    key: "medium" | "tension" | "constraint";
    index: string;
    heading: string;
    item: LensDeckItem;
    isLocked: boolean;
  }[] = [
    {
      key: "medium",
      index: "01",
      heading: "Format or Medium",
      item: medium,
      isLocked: locked.medium,
    },
    {
      key: "tension",
      index: "02",
      heading: "Human Tension",
      item: tension,
      isLocked: locked.tension,
    },
    {
      key: "constraint",
      index: "03",
      heading: "Creative Constraint",
      item: constraint,
      isLocked: locked.constraint,
    },
  ];

  return (
    <section
      aria-labelledby="combinator-heading"
      className="rounded-xl border border-[#E5E5E0] bg-white p-6 md:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#ECECE7] pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#5C5F66]">
            Lens Combinator · Zero typing required
          </p>
          <h2
            id="combinator-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#111214]"
          >
            Collide three random angles into a concrete starting point
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRollUnlocked}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D8D2] bg-white px-4 py-2 text-sm font-medium text-[#111214] transition-colors duration-150 hover:bg-[#F3F3EF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Shuffle className="h-4 w-4 text-[#5C5F66]" aria-hidden="true" />
            <span>Roll Unlocked</span>
          </button>
          <button
            type="button"
            onClick={onGenerate}
            disabled={isGenerating}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{isGenerating ? "Generating Ideas..." : "Generate 3 Ideas"}</span>
          </button>
        </div>
      </div>

      {/* Arena & Scope Selectors */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="mb-2 block text-xs font-medium text-[#5C5F66]">
            Creative Arena
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ARENAS.map((item) => {
              const active = arena === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeArena(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    active
                      ? "bg-[#111214] text-white"
                      : "bg-[#F3F3EF] text-[#45474D] hover:bg-[#E9E9E3] hover:text-[#111214]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-medium text-[#5C5F66]">
            Ambition & Scope
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SCOPES.map((item) => {
              const active = scope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeScope(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    active
                      ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#2563EB]/30"
                      : "bg-[#F3F3EF] text-[#45474D] hover:bg-[#E9E9E3] hover:text-[#111214]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Three Combinator Reels */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {slots.map((slot) => {
          const isCustomConstraint =
            slot.key === "constraint" && Boolean(customConstraintNote);
          return (
            <div
              key={slot.key}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors duration-150 ${
                slot.isLocked
                  ? "border-[#2563EB]/40 bg-[#F8FAFF]"
                  : "border-[#E5E5E0] bg-[#FAFAF8]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#5C5F66]">
                    <span className="font-mono font-medium text-[#111214]">
                      {slot.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{slot.heading}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleLock(slot.key)}
                      aria-label={
                        slot.isLocked
                          ? `Unlock ${slot.heading}`
                          : `Lock ${slot.heading}`
                      }
                      title={slot.isLocked ? "Unlock lens" : "Lock lens"}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        slot.isLocked
                          ? "bg-[#2563EB] text-white"
                          : "text-[#5C5F66] hover:bg-[#ECECE7] hover:text-[#111214]"
                      }`}
                    >
                      {slot.isLocked ? (
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSpinSlot(slot.key)}
                      aria-label={`Spin ${slot.heading}`}
                      title={`New ${slot.heading.toLowerCase()}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5C5F66] transition-colors duration-150 hover:bg-[#ECECE7] hover:text-[#111214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#111214]">
                  {isCustomConstraint ? customConstraintNote : slot.item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5F66]">
                  {isCustomConstraint
                    ? "Loaded from the Oblique Deck. Spin or clear to return to standard constraints."
                    : slot.item.detail}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#ECECE7] text-xs text-[#5C5F66]">
                <span>{slot.isLocked ? "Locked for next spark" : "Unlocked"}</span>
                {isCustomConstraint && onClearCustomConstraint && (
                  <button
                    type="button"
                    onClick={onClearCustomConstraint}
                    className="font-medium text-[#2563EB] hover:underline"
                  >
                    Clear custom
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional Tiny Seed Input */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#ECECE7] pt-5">
        <div className="flex-1">
          <label htmlFor="optional-seed-input" className="sr-only">
            Optional seed word or topic
          </label>
          <input
            id="optional-seed-input"
            type="text"
            value={seed}
            onChange={(e) => onChangeSeed(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onGenerate();
              }
            }}
            placeholder="Optional: add a single word or mood (e.g. rain, late night, thrift store) — or leave blank"
            className="w-full rounded-lg border border-[#D8D8D2] bg-[#FAFAF8] px-4 py-2.5 text-sm text-[#111214] placeholder:text-[#787B82] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>
        <p className="text-xs text-[#5C5F66] whitespace-nowrap shrink-0">
          Tip: Press <kbd className="font-mono font-medium text-[#111214]">Space</kbd> anywhere to roll unlocked lenses
        </p>
      </div>
    </section>
  );
}
