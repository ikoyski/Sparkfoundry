import { useCallback, useEffect, useState } from "react";
import {
  ARENAS,
  CONSTRAINT_LENSES,
  MEDIUM_LENSES,
  STARTER_SPARKS,
  TENSION_LENSES,
} from "./data/combinator";
import { EverydayRescue } from "./components/EverydayRescue";
import { IdeaCard } from "./components/IdeaCard";
import { LensCombinator } from "./components/LensCombinator";
import { MutationDrawer } from "./components/MutationDrawer";
import { ObliqueDeck } from "./components/ObliqueDeck";
import { SavedVault } from "./components/SavedVault";
import { TopBar } from "./components/TopBar";
import {
  ActiveSection,
  ArenaId,
  IdeaSpark,
  LensDeckItem,
  SavedIdea,
  ScopeId,
} from "./types/idea";

const STORAGE_KEY = "sparkfoundry_saved_ideas_v1";

function pickDifferent(
  deck: LensDeckItem[],
  current: LensDeckItem
): LensDeckItem {
  if (deck.length <= 1) return current;
  const candidates = deck.filter((item) => item.id !== current.id);
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("studio");
  const [arena, setArena] = useState<ArenaId>("all");
  const [scope, setScope] = useState<ScopeId>("Weekend Build");

  const [medium, setMedium] = useState<LensDeckItem>(MEDIUM_LENSES[0]);
  const [tension, setTension] = useState<LensDeckItem>(TENSION_LENSES[4]);
  const [constraint, setConstraint] = useState<LensDeckItem>(
    CONSTRAINT_LENSES[1]
  );
  const [locked, setLocked] = useState({
    medium: false,
    tension: false,
    constraint: false,
  });
  const [customConstraintNote, setCustomConstraintNote] = useState<
    string | null
  >(null);
  const [seed, setSeed] = useState("");

  const [sparks, setSparks] = useState<IdeaSpark[]>(STARTER_SPARKS);
  const [hasGeneratedOnce, setHasGeneratedOnce] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [mutatingIdea, setMutatingIdea] = useState<IdeaSpark | null>(null);

  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIdeas));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedIdeas]);

  const rollUnlocked = useCallback(() => {
    if (!locked.medium) {
      setMedium((prev) => pickDifferent(MEDIUM_LENSES, prev));
    }
    if (!locked.tension) {
      setTension((prev) => pickDifferent(TENSION_LENSES, prev));
    }
    if (!locked.constraint) {
      setCustomConstraintNote(null);
      setConstraint((prev) => pickDifferent(CONSTRAINT_LENSES, prev));
    }
  }, [locked]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "button" ||
        target?.isContentEditable
      ) {
        return;
      }
      if (activeSection === "studio" && !mutatingIdea) {
        e.preventDefault();
        rollUnlocked();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, mutatingIdea, rollUnlocked]);

  const handleSpinSlot = (slot: "medium" | "tension" | "constraint") => {
    if (slot === "medium") {
      setMedium((prev) => pickDifferent(MEDIUM_LENSES, prev));
    } else if (slot === "tension") {
      setTension((prev) => pickDifferent(TENSION_LENSES, prev));
    } else {
      setCustomConstraintNote(null);
      setConstraint((prev) => pickDifferent(CONSTRAINT_LENSES, prev));
    }
  };

  const handleToggleLock = (slot: "medium" | "tension" | "constraint") => {
    setLocked((prev) => ({ ...prev, [slot]: !prev[slot] }));
  };

  const generateSparks = async (override?: {
    mediumLabel?: string;
    tensionLabel?: string;
    constraintLabel?: string;
    observationPrompt?: string;
    observationAnswer?: string;
  }) => {
    setIsGenerating(true);
    setError(null);

    const arenaLabel =
      ARENAS.find((a) => a.id === arena)?.label ?? "Surprise Me";

    try {
      const res = await fetch("/api/ideas/spark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          arena: arenaLabel,
          scope,
          medium: override?.mediumLabel ?? medium.label,
          tension: override?.tensionLabel ?? tension.label,
          constraint:
            override?.constraintLabel ??
            customConstraintNote ??
            constraint.label,
          seed,
          observationPrompt: override?.observationPrompt ?? "",
          observationAnswer: override?.observationAnswer ?? "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to generate ideas right now.");
      }

      if (Array.isArray(data.ideas) && data.ideas.length > 0) {
        setSparks(data.ideas);
        setHasGeneratedOnce(true);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while generating ideas."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickRollAndSpark = () => {
    const nextMedium = locked.medium
      ? medium
      : pickDifferent(MEDIUM_LENSES, medium);
    const nextTension = locked.tension
      ? tension
      : pickDifferent(TENSION_LENSES, tension);
    const nextConstraint = locked.constraint
      ? constraint
      : pickDifferent(CONSTRAINT_LENSES, constraint);

    if (!locked.medium) setMedium(nextMedium);
    if (!locked.tension) setTension(nextTension);
    if (!locked.constraint) {
      setCustomConstraintNote(null);
      setConstraint(nextConstraint);
    }

    setActiveSection("studio");
    void generateSparks({
      mediumLabel: nextMedium.label,
      tensionLabel: nextTension.label,
      constraintLabel: locked.constraint
        ? customConstraintNote ?? nextConstraint.label
        : nextConstraint.label,
    });
  };

  const handleToggleSaveIdea = (idea: IdeaSpark) => {
    setSavedIdeas((prev) => {
      const exists = prev.some((item) => item.id === idea.id);
      if (exists) {
        return prev.filter((item) => item.id !== idea.id);
      }
      const next: SavedIdea = {
        ...idea,
        savedAt: new Date().toISOString(),
        notes: "",
      };
      return [next, ...prev];
    });
  };

  const handleSaveMutated = (newIdea: IdeaSpark) => {
    setSavedIdeas((prev) => [
      {
        ...newIdea,
        savedAt: new Date().toISOString(),
        notes: "",
      },
      ...prev,
    ]);
  };

  const handleUseConstraintFromDeck = (constraintText: string) => {
    setCustomConstraintNote(constraintText);
    setLocked((prev) => ({ ...prev, constraint: true }));
    setActiveSection("studio");
  };

  const savedIdSet = new Set(savedIdeas.map((item) => item.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111214]">
      <TopBar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        savedCount={savedIdeas.length}
        onQuickRollAndSpark={handleQuickRollAndSpark}
        isGenerating={isGenerating}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 py-8 md:py-10 space-y-10">
        {/* Editorial Hero Split */}
        {activeSection === "studio" && (
          <section
            aria-label="Introduction"
            className="grid gap-8 lg:grid-cols-[1.25fr_1fr] items-stretch"
          >
            <div className="flex flex-col justify-between rounded-xl border border-[#E5E5E0] bg-white p-7 md:p-9">
              <div>
                <p className="text-xs font-medium text-[#5C5F66]">
                  Anti-Blank-Page Workbench · No prompt required
                </p>
                <h1
                  className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[#111214]"
                  style={{ textWrap: "balance" }}
                >
                  Staring at a blank page with zero ideas? Let friction do the
                  thinking.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#45474D]">
                  Most tools wait for you to type a brilliant prompt. When your
                  head is empty, start by colliding a format, a real human
                  tension, and an unexpected constraint—or answer one ordinary
                  everyday question.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-[#ECECE7]">
                <button
                  type="button"
                  onClick={handleQuickRollAndSpark}
                  disabled={isGenerating}
                  className="rounded-lg bg-[#111214] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27292E] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {isGenerating ? "Generating..." : "Surprise Me With 3 Ideas"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("rescue")}
                  className="rounded-lg border border-[#D8D8D2] bg-white px-4 py-2.5 text-sm font-medium text-[#111214] transition-colors hover:bg-[#F3F3EF] whitespace-nowrap shrink-0"
                >
                  Try Everyday Rescue
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E5E5E0] bg-[#ECECE7] min-h-[240px]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/studio_spark_cards_1795983265462.jpg"
                  alt="Editorial studio desk with cream index cards, a cobalt ink sketch, a wooden pencil, and a brass paperclip"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <p className="font-display text-lg font-medium text-[#45474D]">
                    Index Card Workbench
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Active Workspace Section */}
        {activeSection === "studio" && (
          <LensCombinator
            arena={arena}
            onChangeArena={setArena}
            scope={scope}
            onChangeScope={setScope}
            medium={medium}
            tension={tension}
            constraint={constraint}
            locked={locked}
            onToggleLock={handleToggleLock}
            onSpinSlot={handleSpinSlot}
            onRollUnlocked={rollUnlocked}
            seed={seed}
            onChangeSeed={setSeed}
            onGenerate={() => generateSparks()}
            isGenerating={isGenerating}
            customConstraintNote={customConstraintNote}
            onClearCustomConstraint={() => setCustomConstraintNote(null)}
          />
        )}

        {activeSection === "rescue" && (
          <EverydayRescue
            arena={arena}
            onChangeArena={setArena}
            scope={scope}
            onChangeScope={setScope}
            onGenerateFromObservation={(question, answer) =>
              generateSparks({
                observationPrompt: question,
                observationAnswer: answer,
              })
            }
            isGenerating={isGenerating}
          />
        )}

        {activeSection === "oblique" && (
          <ObliqueDeck onUseConstraintInStudio={handleUseConstraintFromDeck} />
        )}

        {activeSection === "vault" && (
          <SavedVault
            savedIdeas={savedIdeas}
            onRemove={(id) =>
              setSavedIdeas((prev) => prev.filter((item) => item.id !== id))
            }
            onUpdateNotes={(id, notes) =>
              setSavedIdeas((prev) =>
                prev.map((item) =>
                  item.id === id ? { ...item, notes } : item
                )
              )
            }
            onMutate={setMutatingIdea}
            onGoToStudio={() => setActiveSection("studio")}
          />
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] px-5 py-4 text-sm text-[#991B1B]"
          >
            {error}
          </div>
        )}

        {/* Generated / Starter Sparks Grid (shown on Studio and Rescue views) */}
        {(activeSection === "studio" || activeSection === "rescue") && (
          <section aria-labelledby="sparks-results-heading" className="space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2
                  id="sparks-results-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-[#111214]"
                >
                  {hasGeneratedOnce
                    ? "Fresh Idea Sparks"
                    : "Starter Sparks (Click Generate for Fresh Ones)"}
                </h2>
                <p className="mt-1 text-sm text-[#5C5F66]">
                  Every card includes a concrete 15-minute starting step—and you
                  can remix any card in the Mutation Lab.
                </p>
              </div>
              <span className="text-xs font-mono text-[#787B82] whitespace-nowrap">
                {sparks.length} concepts ready
              </span>
            </div>

            {isGenerating ? (
              <div className="grid gap-6 lg:grid-cols-3">
                {[0, 1, 2].map((skeletonIdx) => (
                  <div
                    key={skeletonIdx}
                    className="rounded-xl border border-[#E5E5E0] bg-white p-6 space-y-4"
                  >
                    <div className="h-3.5 w-28 animate-pulse rounded bg-[#ECECE7]" />
                    <div className="h-6 w-4/5 animate-pulse rounded bg-[#ECECE7]" />
                    <div className="h-14 w-full animate-pulse rounded bg-[#F3F3EF]" />
                    <div className="border-t border-[#ECECE7] pt-4 space-y-3">
                      <div className="h-12 w-full animate-pulse rounded bg-[#F3F3EF]" />
                      <div className="h-12 w-full animate-pulse rounded bg-[#F3F3EF]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-3">
                {sparks.map((idea, idx) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    index={idx}
                    isSaved={savedIdSet.has(idea.id)}
                    onSave={handleToggleSaveIdea}
                    onMutate={setMutatingIdea}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="border-t border-[#E5E5E0] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#5C5F66]">
          <span>Sparkfoundry — Built for blank-page days.</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveSection("studio")}
              className="hover:text-[#111214]"
            >
              Spark Studio
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("rescue")}
              className="hover:text-[#111214]"
            >
              Everyday Rescue
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("oblique")}
              className="hover:text-[#111214]"
            >
              Oblique Deck
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("vault")}
              className="hover:text-[#111214]"
            >
              Saved Vault
            </button>
          </div>
        </div>
      </footer>

      <MutationDrawer
        idea={mutatingIdea}
        onClose={() => setMutatingIdea(null)}
        onSaveMutated={handleSaveMutated}
      />
    </div>
  );
}
